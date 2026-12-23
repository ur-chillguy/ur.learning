#!/usr/bin/env bash
set -eu -o pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_HOME:?Android SDK required}"
tools="$ANDROID_HOME/build-tools/35.0.0"
jar="$ANDROID_HOME/platforms/android-35/android.jar"
if [[ ! -f "$jar" || ! -x "$tools/d8" ]]; then
 "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" "platforms;android-35" "build-tools;35.0.0"
fi
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p out "$work"/{assets/{audio,js},classes,res/drawable}
cp -r audio/kids "$work/assets/audio/"
cp js/{kids,kids-data,school}.js "$work/assets/js/"
sed 's/window.print()/window.alert("print-sheet")/g' -i "$work/assets/js/kids.js"
sed 's|href="./"|href="kids.html"|g;s|Kembali ke ur.learning|Beranda Kids|g;s|<a class="brand" href="kids.html"|<a class="brand" onclick="location.reload()"|;s|<a href="kids.html"|<a onclick="location.reload()"|' kids.html > "$work/assets/kids.html"
cp android/Reader.java "$work"
dest="$PWD/out/ur.learning-Kids-1.14.0.apk"
cd "$work"
cat > AndroidManifest.xml <<'XML'
<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="id.urlearning.kids.preview" android:versionCode="11400" android:versionName="1.14.0">
 <uses-sdk android:minSdkVersion="26" android:targetSdkVersion="35"/>
 <application android:theme="@android:style/Theme.Material.Light.NoActionBar" android:icon="@drawable/buddy" android:label="ur.learning Kids" android:allowBackup="false" android:usesCleartextTraffic="false">
  <activity android:name=".Reader" android:configChanges="screenSize|orientation|keyboardHidden|smallestScreenSize" android:exported="true">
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
javac --release 8 -classpath "$jar" -d classes Reader.java
"$tools/d8" --min-api 26 --lib "$jar" --output . $(find classes -name '*.class')
"$tools/aapt2" compile --dir res -o compiled.zip
"$tools/aapt2" link -o raw.apk -I "$jar" --manifest AndroidManifest.xml -A assets -0 mp3 compiled.zip
zip -q raw.apk classes.dex
"$tools/zipalign" -f 4 raw.apk aligned.apk
export PASS="$(openssl rand -hex 20)"
keytool -genkeypair -alias preview -keystore test.p12 -storepass:env PASS -keyalg RSA -keysize 2048 -validity 3650 -dname "CN=Kids Preview"
"$tools/apksigner" sign --ks test.p12 --ks-pass env:PASS --out "$dest" aligned.apk
"$tools/apksigner" verify --verbose "$dest"
"$tools/aapt" dump badging "$dest" | head -20 || true
unzip -tq "$dest"
sha256sum "$dest"
