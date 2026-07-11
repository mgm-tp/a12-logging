import { LogLevel } from "some-other-package";

// LogLevel from a different package should NOT be transformed
const level1 = LogLevel.INFO;
const level2 = LogLevel.WARN;

if (currentLevel === LogLevel.ERROR) {
	console.log("error level");
}
