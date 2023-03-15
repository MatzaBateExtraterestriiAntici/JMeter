import java.text.SimpleDateFormat; // necessary
import java.util.Calendar; // imports
import java.util.Date;

SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd"); // define date format
Date date = sdf.parse(vars.get("dateToday")); // get date300DaysFromNow from User Defined variables

Calendar cal = Calendar.getInstance(); // get Calendar instance

// Edit the current date
cal.setTime(date); // set Calendar time to date
cal.add(Calendar.DATE, 300); // add 300 days to the original date
date = cal.getTime(); // set the new value for date
vars.put("date300DaysFromNow",sdf.format(date)); // update date300DaysFromNow JMeter variable

log.info("date300DaysFromNow=" + vars.get("date300DaysFromNow")); // print value of date300DaysFromNow to jmeter.log