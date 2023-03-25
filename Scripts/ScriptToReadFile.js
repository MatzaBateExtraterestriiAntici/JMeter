//string str = String.valueOf(${__FileToString(${pathToScripts}/parallel.calls,,)});

log.info("STARTED:");
function returnTextContentFromFile(path) {
return ${__FileToString(C:\Users\AdrianDLocal\Downloads\parallel.calls,,)};
}

var txt = returnTextContentFromFile();

vars.put("runParallelCalls", txt);

log.info("Do we want to run the calls in PARALLEL ??? Answer = " + vars.get("runParallelCalls")); // print to jmeter.log
