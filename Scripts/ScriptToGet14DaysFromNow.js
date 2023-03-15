import java.text.SimpleDateFormat; // necessary
import java.util.Calendar; // imports
import java.util.Date;

SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd"); // define date format
Date date = sdf.parse(vars.get("dateToday")); // get date14DaysFromNow from User Defined variables

Calendar cal = Calendar.getInstance(); // get Calendar instance

// Edit the current date
cal.setTime(date); // set Calendar's time to be date
cal.add(Calendar.DATE, 14); // add 14 days to the original date
date = cal.getTime(); // set the new value for date
vars.put("date14DaysFromNow",sdf.format(date)); // update date14DaysFromNow JMeter variable

log.info("date14DaysFromNow=" + vars.get("date14DaysFromNow")); // print value of date14DaysFromNow to jmeter.log