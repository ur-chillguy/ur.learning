package id.urlearning.kids.preview;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.view.View;
import android.widget.FrameLayout;
import android.print.*;
import java.io.*;

public final class Reader extends Activity {
 private WebView web;
 private static final String ORIGIN="https://appassets.androidplatform.net/";
 /* versi web yang dibawa di dalam APK, diisi oleh build.sh */
 private static final String VERSI="0";
 private static final String SITE="https://ur-chillguy.github.io/ur.learning/";
 private volatile boolean disconnected=false;
 private boolean page(String path){
  return path!=null&&path.matches("/(index|english|korean|kids)[.]html|/");
 }
 /* Benar kalau halaman di web lebih tua daripada yang dibawa APK; saat itu yang dipakai salinan di APK. */
 private static boolean lama(String html){
  java.util.regex.Matcher m=java.util.regex.Pattern.compile("[?]v=([0-9]+)[.]([0-9]+)[.]([0-9]+)").matcher(html);
  if(!m.find())return true;
  String[] v=VERSI.split("[.]");
  for(int i=0;i<3;i++){int a=Integer.parseInt(m.group(i+1)),b=Integer.parseInt(v[i]);if(a!=b)return a<b;}
  return false;
 }
 /* Setelah APK diperbarui, salinan web lama dibuang supaya tidak menutupi isi APK yang lebih baru. Progres tidak tersentuh. */
 private void segarkan(){
  android.content.SharedPreferences app=getSharedPreferences("app",0);
  if(VERSI.equals(app.getString("versi","")))return;
  for(File dir:new File[]{getFilesDir(),new File(getFilesDir(),"js")}){
   File[] isi=dir.listFiles();
   if(isi!=null)for(File f:isi)if(f.isFile()&&(f.getName().endsWith(".html")||f.getName().endsWith(".js")||f.getName().endsWith(".tmp")))f.delete();
  }
  getSharedPreferences("versions",0).edit().clear().apply();
  app.edit().putString("versi",VERSI).apply();
 }
 private InputStream content(String path)throws IOException{
  String name=path.substring(1);
  if(name.length()==0)name="index.html";
  if(name.equals("js/three.min.js"))return getAssets().open(name);
  File file=new File(getFilesDir(),name);
  if(!disconnected){
   java.net.HttpURLConnection conn=(java.net.HttpURLConnection)new java.net.URL(SITE+name).openConnection();
   try{
    conn.setInstanceFollowRedirects(false);
    conn.setConnectTimeout(3500);conn.setReadTimeout(5500);
    conn.setRequestProperty("Cache-Control","no-cache");
    String etag=getSharedPreferences("versions",0).getString(name,null);
    if(file.exists()&&etag!=null)conn.setRequestProperty("If-None-Match",etag);
    int status=conn.getResponseCode();
    if(status==200){
     String mime=conn.getContentType();
     if(mime==null||!(name.endsWith(".html")?mime.contains("html"):mime.contains("javascript")))throw new IOException("Unexpected content");
     ByteArrayOutputStream bytes=new ByteArrayOutputStream();
     try(InputStream in=conn.getInputStream()){
      byte[] buffer=new byte[16384];
      for(int n;(n=in.read(buffer))!=-1;){
       bytes.write(buffer,0,n);
       if(bytes.size()>12000000)throw new IOException("Content too large");
      }
     }
     if(bytes.size()<10)throw new IOException("Incomplete content");
     byte[] data=bytes.toByteArray();
     if(name.endsWith(".html")&&lama(new String(data,"UTF-8")))throw new IOException("Older than the bundled copy");
     if(name.equals("english.html")||name.equals("js/kids.js"))data=new String(data,"UTF-8").replace("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js","js/three.min.js").replace("window.print()","window.alert(\"print-sheet\")").getBytes("UTF-8");
     File dir=file.getParentFile();dir.mkdirs();
     File tmp=File.createTempFile("web", ".tmp",dir);
     try(FileOutputStream out=new FileOutputStream(tmp)){out.write(data);}
     if(tmp.renameTo(file))getSharedPreferences("versions",0).edit().putString(name,conn.getHeaderField("ETag")).apply();
     else tmp.delete();
     return new ByteArrayInputStream(data);
    }
   }catch(IOException ignored){disconnected=true;}finally{conn.disconnect();}
  }
  return file.exists()?new FileInputStream(file):getAssets().open(name);
 }
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  segarkan();
  FrameLayout frame=new FrameLayout(this);
  web=new WebView(this);
  frame.addView(web);
  frame.setOnApplyWindowInsetsListener((view,insets)->{
   view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
   return insets.consumeSystemWindowInsets();
  });
  setContentView(frame);
  WebSettings s=web.getSettings();
  s.setJavaScriptEnabled(true);
  s.setDomStorageEnabled(true);
  s.setAllowFileAccess(false);
  s.setAllowContentAccess(false);
  s.setBlockNetworkLoads(true);
  s.setMediaPlaybackRequiresUserGesture(false);
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest request){
    return !(request.getUrl().toString().startsWith(ORIGIN)&&page(request.getUrl().getPath()));
   }
   @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest req){
    String path=req.getUrl().getPath();
    if(req.getUrl().toString().startsWith(ORIGIN)&&path!=null&&(page(path)||path.matches("/(js/[a-zA-Z0-9_-]+[.]js|js/three[.]min[.]js)"))){
     if(req.isForMainFrame())disconnected=false;
     try{return new WebResourceResponse(path.endsWith(".js")?"application/javascript":"text/html","UTF-8",content(path));}
     catch(IOException ignored){}
    }
    return new WebResourceResponse("text/plain","UTF-8",new ByteArrayInputStream(new byte[0]));
   }
  });
  web.setWebChromeClient(new WebChromeClient(){
   @Override public boolean onJsConfirm(WebView v,String url,String msg,JsResult result){
    new android.app.AlertDialog.Builder(Reader.this).setMessage(msg).setPositiveButton("Ya",(d,i)->result.confirm()).setNegativeButton("Batal",(d,i)->result.cancel()).setOnCancelListener(d->result.cancel()).show();
    return true;
   }
   @Override public boolean onJsAlert(WebView v,String url,String msg,JsResult result){
    if(!"print-sheet".equals(msg))return false;
    result.confirm();
    PrintManager pm=(PrintManager)getSystemService(PRINT_SERVICE);
    if(pm!=null)pm.print("Kelas Buddy",web.createPrintDocumentAdapter("Kelas Buddy"),null);
    return true;
   }
  });
  web.loadUrl(ORIGIN+"index.html");
 }
 /* Halaman yang menentukan (js/mundur.js): naik satu tingkat, atau false kalau sudah di lobi dan aplikasi boleh dikecilkan.
    Halaman yang tidak menjawab tidak boleh mengurung pengguna, jadi setelah 1,5 detik aplikasi tetap dikecilkan. */
 private int mundur=0;
 private void keluar(){moveTaskToBack(true);}
 @Override public void onBackPressed(){
  final int ini=++mundur;
  final Runnable macet=()->{if(ini==mundur){mundur++;keluar();}};
  web.postDelayed(macet,1500);
  web.evaluateJavascript("window.URMUNDUR?URMUNDUR():null",jawab->{
   web.removeCallbacks(macet);
   if(ini!=mundur)return;
   if(!"true".equals(jawab))keluar();
  });
 }
 /* tombol kembali yang ditahan lama langsung mengecilkan aplikasi dari halaman mana pun */
 @Override public boolean onKeyLongPress(int kode,android.view.KeyEvent e){
  if(kode!=android.view.KeyEvent.KEYCODE_BACK)return super.onKeyLongPress(kode,e);
  keluar();return true;
 }
 @Override public void onPause(){web.onPause();super.onPause();}
 @Override public void onResume(){super.onResume();web.onResume();}
 @Override public void onDestroy(){web.destroy();super.onDestroy();}
}
