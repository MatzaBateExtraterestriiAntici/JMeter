import java.text.SimpleDateFormat; // necessary
import java.util.Calendar; // imports
import java.util.Date;

SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd"); // define date format
Date date = sdf.parse(vars.get("dateToday")); // get date2DaysFromNow from User Defined variables

Calendar cal = Calendar.getInstance(); // get Calendar instance

// Edit the current date
cal.setTime(date); // set Calendar time to date
cal.add(Calendar.DATE, 2); // add 2 days from the original date
date = cal.getTime(); // set the new value for date
vars.put("date2DaysFromNow",sdf.format(date)); // update date2DaysFromNow JMeter variable

log.info("date2DaysFromNow=" + vars.get("date2DaysFromNow")); // print value of date2DaysFromNow to jmeter.log