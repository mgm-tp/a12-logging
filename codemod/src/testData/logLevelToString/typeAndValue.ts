import { LogLevel, Settings } from "@com.mgmtp.a12.utils/utils-logging";

// LogLevel used as both value and type
function handleLevel(level: LogLevel): void {
	if (level === LogLevel.ERROR) {
		console.error("Error!");
	}
}

const myLevel: LogLevel = LogLevel.INFO;
