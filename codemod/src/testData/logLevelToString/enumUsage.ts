import { LogLevel, Settings } from "@com.mgmtp.a12.utils/utils-logging";

// Using LogLevel enum values
const level1 = LogLevel.INFO;
const level2 = LogLevel.TRACE;
const level3 = LogLevel.LOG;
const level4 = LogLevel.WARN;
const level5 = LogLevel.ERROR;

// In conditionals
if (currentLevel === LogLevel.INFO) {
	console.log("info level");
}

// In function calls
Settings.isActive(LogLevel.WARN);

// In object literals
const config = {
	"my.namespace": LogLevel.INFO,
	"other.namespace": LogLevel.TRACE
};
