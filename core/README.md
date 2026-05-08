# Logging Framework

This package contains a dependency logging framework to be used with JavaScript (ECMA Script >= 5) or TypeScript >= 2.4.

## How to log

To capture log messages just import ``LoggerFactory`` to obtain a logger.

```js
import { LoggerFactory } from "@com.mgmtp.a12.utils/utils-logging";
```

in your code obtain a logger and start logging:

```js
const myLogger = LoggerFactory.getLogger("my-namespace");
myLogger.log("I", "can", "log", "something");
```

Note that a logger is obtained for a certain namespace. A logger is created the first time a logger is obtained for a namespace. Any subsequent call with same namespace will return the same logger.

You are encouraged to learn more about the capabilities of the Logger interface as well as the meaning of the certain log levels defined (see ``lib/api.d.ts``).

## How to process data

By default the Library employs the ``lib/strategy/DiscardStrategy.d.ts`` which just discards any log.

### Examples

#### Minimal

```js
// assuming your namespaces are seperated by DOT
import { Settings, ConsoleLoggingStrategy } from "@com.mgmtp.a12.utils/utils-logging";
Settings.LogStrategy = new ConsoleLoggingStrategy(console, undefined, {
    filterNamespace: (nameSpace: string): => nameSpace.indexOf(".internal.") === -1;
});
// Done!
```

#### Advanced

```js
import { Settings, ConsoleLoggingStrategy } from "@com.mgmtp.a12.utils/utils-logging"
import { LogLevel } from "@com.mgmtp.a12.utils/utils-logging";
const generalLogger = new ConsoleLoggingStrategy(console, undefined, {
    filterNamespace: (nameSpace: string) => nameSpace.indexOf(".internal.") === -1;
});
Settings.LogStrategy = {
    digest(namespace: string, level: LogLevel, date: Date, message?: any, ...optionalParams: any[]): void {
        // implement any desired behaviour here
        switch(namespace)
        {
            // ....
            case "my.namespace":
            // Do something special, send to backend etc
            break;
            // ....
            default: generalLogger.digest(namespace, level, date, message, ...optionalParams);
            break;
        }
    }
}
// Done!
```

#### Namespace specific Configuration

```js
import { Settings, ConsoleLoggingStrategy, MultiLoggingStrategy } from "@com.mgmtp.a12.utils/utils-logging"
import { LogLevel, LoggingStrategy } from "@com.mgmtp.a12.utils/utils-logging";

// config could be stored anywhere
const config = {
    "my.cool.namespace": LogLevel.INFO,
    "my.other.cool.namespace": LogLevel.TRACE
};
const strategies: LoggingStrategy[] = Object.keys(config).reduce(
    (a, configKey) => {
        // foreach custom logLevel namespace, add a console logger which
        // has a local logLevel
        a.push(new ConsoleLoggingStrategy(console, config[configKey], {
            filterNamespace: ns => ns !== configKey
        }));
        return a;
    },
    []
);

Settings.LogStrategy = new MultiLoggingStrategy(
    ...strategies,
    // add default filter out all specific namespaces
    new ConsoleLoggingStrategy(console, undefined, {
        filterNamespace: ns => config.hasOwnProperty(ns)
    })
);
// Done!
```

#### Determine wether the current Settings are in the default state

```js
import { Settings, ConsoleLoggingStrategy } from "@com.mgmtp.a12.utils/utils-logging"
const isDefaultStrategy = Settings.DefaultStrategy === Settings.LogStrategy;
const isDefaultLogLevel = Settings.DefaultLogLevel === Settings.LogLevel;
// Done!
```

#### Determine if a specific logLevel is currently active

```js
import { Settings} from "@com.mgmtp.a12.utils/utils-logging"
import { LogLevel } from "@com.mgmtp.a12.utils/utils-logging"
const isInfoActive = Settings.isActive(LogLevel.INFO);

// Done!
```

Out of the box this library is shipping with four distinct logger factories:

- ``ConsoleLoggingStrategy`` which delegates to console if a log message meets or exceeds a certain local severity (see ``lib/strategy/ConsoleStrategies.d.ts``) or by default the global configured loglevel
- ``BaseConsoleLoggingStrategy`` which delegates to console anyways (see ``lib/strategy/ConsoleStrategies.d.ts``)
- ``MinLogLevelLoggingStrategy`` which delegates to another logging strategy if a log message meets or exceeds a certain local severity (see ``lib/strategy/MinLogLevelLoggingStrategy.d.ts``) or by default the global configured loglevel
- ``MultiLoggingStrategy`` which delegates to multiple instances of logging strategy (see ``lib/strategy/MultiLoggingStrategy.d.ts``)

With those implementations you can start right away with console.
As a more advanced usecase you might want to consider to defer processing of log data to a remote location. For this you can simply write a logging strategy which takes care of serializing data and handling remote communication.

## Development

### Scripts

In order to get a list of all scripts use:

```sh
npm run
```

To compile typescript, use:

```sh
node --run build
```

To run tests with coverage, use:

```sh
node --run test
```
