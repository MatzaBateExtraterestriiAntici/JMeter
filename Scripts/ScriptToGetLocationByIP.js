addClassPath("JMETER_HOME/lib/gson-2.8.6.jar");

import com.google.gson.Gson;

import java.io.*;
import java.net.*;

public class HTTP {

   public static String get(String urlToRead) {
      URL url;
      HttpURLConnection conn;
      BufferedReader rd;
      String line;
      String result = "";
      try {
         url = new URL(urlToRead);
         conn = (HttpURLConnection) url.openConnection();
         conn.setRequestMethod("GET");
         rd = new BufferedReader(new InputStreamReader(conn.getInputStream()));
         while ((line = rd.readLine()) != null) {
            result += line;
         }
         rd.close();
      } catch (Exception e) {
         e.printStackTrace();
      }
      return result;
   }
}

public class IPInfo {
   public String ip;
   public String ip_number;
   public String ip_version;
   public String country_name;
   public String country_code2;
   public String isp;
   public String response_code;
   public String response_message;
}

Gson gson = new Gson();

String ip = org.apache.jmeter.util.JMeterUtils.getLocalHostIP();

log.info(ip);

log.info(HTTP.get("https://api.iplocation.net/?ip=" + ip));

//IPInfo info = gson.fromJson(HTTP.get("http://smart-ip.net/geoip-json/" + ip), IPInfo.class);
IPInfo info = gson.fromJson(HTTP.get("https://api.iplocation.net/?ip=" + ip), IPInfo.class);

log.info(info.ip);
log.info(info.ip_number);
log.info(info.ip_version);
log.info(info.country_name);
log.info(info.country_code2);
log.info(info.isp);
log.info(info.response_code);
log.info(info.response_message);

vars.put("machineCity", info.country_name);
