// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

import { expect } from "chai";
import { spy } from "sinon";

import type { LoggingStrategy } from "../api.js";
import { LoggerFactory, Settings } from "../index.js";
import { LogLevel } from "../lib/api.js";

const digestSpy = spy();
const strategy: LoggingStrategy = {
	digest: digestSpy
};

/* oxlint-disable no-unused-expressions -- chai assertions like `expect(x).to.be.true` are expressions by design */
describe("LoggerFactory", () => {
	beforeEach(() => {
		Settings.LogStrategy = strategy;
		digestSpy.resetHistory();
	});

	it("caches a logger on behalf of namespace", () => {
		const namespace = "cache-behavior";
		expect(LoggerFactory.getLogger(namespace)).to.equal(LoggerFactory.getLogger(namespace));
	});

	it("creates one logger for each namespace", () => {
		expect(LoggerFactory.getLogger("ns-1")).to.not.equal(LoggerFactory.getLogger("ns-2"));
	});

	it("declares right log level against strategy", () => {
		const namespace = "log-level.test";

		for (const level in LogLevel) {
			if (typeof level === "string" && level.match(/^[A-Z]+$/)) {
				const msg = `${level}: Hey hey from the test`;
				digestSpy.resetHistory();

				const numericLevel = LogLevel[level];

				switch (level) {
					case "TRACE":
						LoggerFactory.getLogger(namespace).trace(msg);
						break;
					case "LOG":
						LoggerFactory.getLogger(namespace).log(msg);
						break;
					case "INFO":
						LoggerFactory.getLogger(namespace).info(msg);
						break;
					case "WARN":
						LoggerFactory.getLogger(namespace).warn(msg);
						break;
					case "ERROR":
						LoggerFactory.getLogger(namespace).error(msg);
						break;
					default:
						throw new Error(`untested log level ${level}`);
				}

				expect(digestSpy.firstCall.args[0], `Level ${level} - namespace`).to.equal(namespace);
				expect(digestSpy.firstCall.args[1], `Level ${level} - numeric level`).to.equal(
					numericLevel
				);
				expect(digestSpy.firstCall.args[2], `Level ${level} - Date`).to.be.instanceOf(Date);
			}
		}
	});

	it(`resorts to namespace ${LoggerFactory.rootNamespace} if none specified`, () => {
		const n = "";
		const logger = LoggerFactory.getLogger(n);

		expect(logger).to.not.be.null;
		digestSpy.resetHistory();

		logger.trace("x");

		expect(digestSpy.firstCall.args[0], `Namespace passed in ${n} - namespace`).to.equal(
			LoggerFactory.rootNamespace
		);
		expect(digestSpy.firstCall.args[1], `Namespace passed in ${n} - numeric level`).to.equal(
			LogLevel.TRACE
		);
		expect(digestSpy.firstCall.args[2], `Namespace passed in ${n} - Date`).to.be.instanceOf(Date);
		expect(digestSpy.firstCall.args[3], `Namespace passed in ${n} - Message`).to.be.equal("x");
	});
});
