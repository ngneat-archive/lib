import { Rule, SchematicContext, Tree } from "@angular-devkit/schematics";
import { NodePackageInstallTask } from "@angular-devkit/schematics/tasks";
import { Schema } from "./schema";
import { execSync } from "child_process";
import { addPackageToPackageJsonFactory } from "../utils/package";

export function installDependencies(options: Schema): Rule {
  return (host: Tree, context: SchematicContext) => {
    const deps = [
      {
        name: "@commitlint/cli",
        version: "^17.0.3",
      },
      {
        name: "@commitlint/config-conventional",
        version: "^17.0.3",
      },
      {
        name: "all-contributors-cli",
        version: "^6.20.0",
      },
      {
        name: "lint-staged",
        version: "^13.0.3",
      },
      {
        name: "prettier",
        version: "^2.7.1",
      },
      {
        name: "husky",
        version: "^8.0.1",
      },
      {
        name: "cross-env",
        version: "^7.0.3",
      },
      {
        name: "@types/jasmine",
        version: "^4.0.3",
      },
      {
        name: "commitizen",
        version: "^4.2.5",
      },
    ];

    if (!options.skipLib) {
      if (!options.skipSpectator) {
        // install spectator synchronously so we can use it for external schematics command later on.
        execSync("npm install --silent --save-dev @ngneat/spectator@11.1.3", {
          windowsHide: true,
        });
        deps.push({ name: "@ngneat/spectator", version: "^11.1.3" });
      }
      if (!options.skipAngularCliGhPages) {
        // install angular-cli-ghpages synchronously so we can use it for external schematics command later on.
        execSync("npm install --silent --save-dev angular-cli-ghpages@1.0.3", {
          windowsHide: true,
        });
        deps.push({ name: "angular-cli-ghpages", version: "^1.0.3" });
      }
    }

    const addPackageToPackageJson = addPackageToPackageJsonFactory(
      host,
      "devDependencies"
    );

    deps.forEach((dep) => {
      addPackageToPackageJson(dep.name, dep.version);
    });

    context.addTask(new NodePackageInstallTask());
    context.logger.log("info", "⌛ Adding packages...");

    return host;
  };
}
