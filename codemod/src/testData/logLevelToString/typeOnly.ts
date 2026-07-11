import type { LogLevel } from "@com.mgmtp.a12.utils/utils-logging";

// Already type-only import, used as type annotation
function logMessage(level: LogLevel, message: string): void {
	console.log(level, message);
}
