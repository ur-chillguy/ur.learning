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
mode=$1
if [[ "$mode" = Voice ]]; then
 cp voice/NOTICE.txt "$work/assets/voice-notice.txt"
fi
cp js/*.js "$work/assets/js/"
cp index.html english.html korean.html kids.html "$work/assets/"
npm pack --silent --ignore-scripts three@0.128.0 --pack-destination "$work"
tar -xOf "$work/three-0.128.0.tgz" package/build/three.min.js > "$work/assets/js/three.min.js"
tar -xOf "$work/three-0.128.0.tgz" package/LICENSE > "$work/assets/three-license.txt"
sed -i 's|https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js|js/three.min.js|g' "$work/assets/english.html"
sed -i 's/window.print()/window.alert("print-sheet")/g' "$work/assets/js/kids.js"
cp android/Reader.java "$work"
dest="$PWD/out/ur.learning-$mode-1.16.0.apk"
cd "$work"
cat > AndroidManifest.xml <<'XML'
<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="id.urlearning.MODEID" android:versionCode="11600" android:versionName="1.16.0">
 <uses-sdk android:minSdkVersion="26" android:targetSdkVersion="35"/>
 <application android:theme="@android:style/Theme.Material.Light.NoActionBar" android:icon="@drawable/buddy" android:label="ur.learning MODE" android:allowBackup="false" android:usesCleartextTraffic="false">
  <activity android:name="id.urlearning.kids.preview.Reader" android:configChanges="screenSize|orientation|keyboardHidden|smallestScreenSize" android:exported="true">
   <intent-filter><action android:name="android.intent.action.MAIN"/><category android:name="android.intent.category.LAUNCHER"/></intent-filter>
  </activity>
 </application>
</manifest>
XML
sed -i "s/ur.learning MODE/ur.learning $mode/;s/MODEID/${mode,,}test/" AndroidManifest.xml
if [[ "$mode" == Sync ]]; then
 sed -i 's/SYNC=false/SYNC=true/' Reader.java
 sed -i '/<uses-sdk/a\ <uses-permission android:name="android.permission.INTERNET"/>' AndroidManifest.xml
fi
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
