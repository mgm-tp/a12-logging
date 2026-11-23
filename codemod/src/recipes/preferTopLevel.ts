// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

import {
	migrateImports,
	type ImportMigrationConfiguration,
	type Recipe
} from "@com.mgmtp.a12.devtools/codemod";

const packageName = "@com.mgmtp.a12.utils/utils-logging";

const migrationConfig: ImportMigrationConfiguration = {
	pathMigrations: [{ from: `${packageName}/**`, to: packageName }]
};

export const preferTopLevelImportsRecipe: Recipe = {
	metadata: {
		id: "preferTopLevel",
		description: "Migrates imports from deep paths to top-level imports",
		supportedVersions: "^6.1.0"
	},

	execute(project): void {
		project.getSourceFiles().forEach(file => migrateImports(file, migrationConfig));
	}
};
