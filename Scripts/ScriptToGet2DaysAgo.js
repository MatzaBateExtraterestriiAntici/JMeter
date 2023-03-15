import java.text.SimpleDateFormat; // necessary
import java.util.Calendar; // imports
import java.util.Date;

SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd"); // define date format
Date date = sdf.parse(vars.get("dateToday")); // get date2DaysAgo from User Defined variables

Calendar cal = Calendar.getInstance(); // get Calendar instance

// Edit the current date
cal.setTime(date); // set Calendar time to date
cal.add(Calendar.DATE, -2); // subtract 2 days from the original date
date = cal.getTime(); // set the new value for date
vars.put("date2DaysAgo",sdf.format(date)); // update date2DaysAgo JMeter variable

log.info("date2DaysAgo=" + vars.get("date2DaysAgo")); // print value of date2DaysAgo to jmeter.log