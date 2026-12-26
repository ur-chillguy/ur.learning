#!/usr/bin/env bash
# Membuat out/ur.learning-<versi>.apk. Isi web ikut di dalam APK dan diperbarui sendiri dari situs saat ada internet.
# Perlu ANDROID_HOME dan JDK 17 ke atas. UR_KUNCI = folder kunci tetap (di luar repo); tanpa itu dipakai kunci sekali pakai dan
# APK-nya tidak bisa memperbarui yang sudah terpasang. Jangan pernah memasukkan folder kunci ke repo.
# UR_THREE = salinan three-0.128.0.tgz kalau tidak mau mengunduh.
set -eu -o pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_HOME:?Android SDK required}"
win(){ if command -v cygpath >/dev/null; then cygpath -m "$1"; else printf '%s' "$1"; fi; }
sdk=$(win "$ANDROID_HOME"); exe=; bat=
if command -v cygpath >/dev/null; then exe=.exe; bat=.bat; fi
jar="$sdk/platforms/android-35/android.jar"
tools=$(ls -d "$sdk"/build-tools/3[5-9].* 2>/dev/null | sort -V | tail -1 || true)
if [[ ! -f "$jar" || -z "$tools" ]]; then
 "$sdk/cmdline-tools/latest/bin/sdkmanager$bat" "platforms;android-35" "build-tools;35.0.0"
 tools="$sdk/build-tools/35.0.0"
fi
versi=$(sed -n "s/.*VER='\([0-9]*\.[0-9]*\.[0-9]*\)'.*/\1/p" js/home.js | head -1)
IFS=. read -r a b c <<<"$versi"; kode=$((a*10000+b*100+c))
work=$(win "$(mktemp -d)"); trap 'rm -rf "$work"' EXIT
mkdir -p out "$work"/{assets/js,classes,res/drawable}
cp js/*.js "$work/assets/js/"
cp index.html english.html korean.html kids.html "$work/assets/"
if [[ -n "${UR_THREE:-}" ]]; then cp "$UR_THREE" "$work/three-0.128.0.tgz"; else npm pack --silent --ignore-scripts three@0.128.0 --pack-destination "$work" >/dev/null; fi
echo "884dacca6a330e45600a09ec5439283f50b76aa6  $work/three-0.128.0.tgz" | sha1sum -c --quiet
( cd "$work"; tar -xOf three-0.128.0.tgz package/build/three.min.js > assets/js/three.min.js; tar -xOf three-0.128.0.tgz package/LICENSE > assets/three-license.txt )
sed -i 's|https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js|js/three.min.js|g' "$work/assets/english.html"
sed -i 's/window.print()/window.alert("print-sheet")/g' "$work/assets/js/kids.js"
sed "s/VERSI=\"0\"/VERSI=\"$versi\"/" android/Reader.java > "$work/Reader.java"
dest="$(win "$PWD")/out/ur.learning-$versi.apk"
kunci=$work/kunci; if [[ -n "${UR_KUNCI:-}" ]]; then kunci=$(win "$UR_KUNCI"); fi
cd "$work"
cat > AndroidManifest.xml <<XML
<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="id.urlearning.app" android:versionCode="$kode" android:versionName="$versi">
 <uses-sdk android:minSdkVersion="26" android:targetSdkVersion="35"/>
 <uses-permission android:name="android.permission.INTERNET"/>
 <application android:theme="@android:style/Theme.Material.Light.NoActionBar" android:icon="@drawable/buddy" android:label="ur.learning" android:allowBackup="false" android:usesCleartextTraffic="false">
  <activity android:name="id.urlearning.kids.preview.Reader" android:configChanges="screenSize|orientation|keyboardHidden|smallestScreenSize" android:exported="true">
   <intent-filter><action android:name="android.intent.action.MAIN"/><category android:name="android.intent.category.LAUNCHER"/></intent-filter>
  </activity>
 </application>
</manifest>
XML
cat > res/drawable/buddy.xml <<'XML'
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
 <path android:fillColor="#1D5748" android:pathData="M0,0H108V108H0Z"/>
 <path android:fillColor="#FFCF64" android:pathData="M54,16L66,38L92,43L74,62L78,88L54,76L30,88L34,62L16,43L42,38Z"/>
 <path android:strokeWidth="5" android:strokeColor="#1D5748" android:strokeLineCap="round" android:pathData="M44,49v3M64,49v3M47,61Q54,68 61,61"/>
</vector>
XML
javac -encoding UTF-8 --release 8 -Xlint:-options -classpath "$jar" -d classes Reader.java
"$tools/d8$bat" --min-api 26 --lib "$jar" --output . $(find classes -name '*.class')
"$tools/aapt2$exe" compile --dir res -o compiled.zip
"$tools/aapt2$exe" link -o raw.apk -I "$jar" --manifest AndroidManifest.xml compiled.zip
# aapt2 -A di Windows menulis nama "assets/js\x.js" yang tidak ditemukan Android, jadi isinya ditambahkan satu per satu dengan aapt
"$tools/aapt$exe" add raw.apk classes.dex $(find assets -type f) >/dev/null
"$tools/zipalign$exe" -f 4 raw.apk aligned.apk
if [[ ! -f "$kunci/ur-learning.p12" ]]; then
 mkdir -p "$kunci"; openssl rand -hex 24 > "$kunci/sandi.txt"
 keytool -genkeypair -alias urlearning -keystore "$kunci/ur-learning.p12" -storetype PKCS12 -storepass:file "$kunci/sandi.txt" -keyalg RSA -keysize 3072 -validity 12000 -dname "CN=ur.learning" 2>/dev/null
fi
"$tools/apksigner$bat" sign --ks "$kunci/ur-learning.p12" --ks-pass "file:$kunci/sandi.txt" --out "$dest" aligned.apk
"$tools/apksigner$bat" verify --print-certs "$dest" | grep -i 'SHA-256' | head -1
"$tools/zipalign$exe" -c 4 "$dest"
"$tools/aapt$exe" dump badging "$dest" | grep -E "^(package|sdkVersion|targetSdk|application-label:|launchable)"
unzip -tq "$dest"
mkdir isi; ( cd isi; "$(command -v jar)" xf "$dest" ); diff -r assets isi/assets
"$tools/aapt$exe" list "$dest" | grep -c '^assets/js/[a-zA-Z0-9_.-]*[.]js$' | grep -qx "$(ls assets/js | wc -l | tr -d ' ')" || { echo "Isi js di APK tidak lengkap"; exit 1; }
sha256sum "$dest"
