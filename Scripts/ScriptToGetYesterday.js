import java.text.SimpleDateFormat; // necessary
import java.util.Calendar; // imports
import java.util.Date;

SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd"); // define date format
Date date = sdf.parse(vars.get("dateToday")); // get dateYesterday from User Defined variables

Calendar cal = Calendar.getInstance(); // get Calendar instance

// Edit the current date
cal.setTime(date); // set Calendar's time to be date 
cal.add(Calendar.DATE, -1); // subtract 1 day from the original date
date = cal.getTime(); // set the new value for date 
vars.put("dateYesterday",sdf.format(date)); // update dateYesterday JMeter variable

log.info("dateYesterday=" + vars.get("dateYesterday")); // print value of dateYesterday to jmeter.log
