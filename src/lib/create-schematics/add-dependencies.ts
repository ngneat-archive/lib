import { Tree } from "@angular-devkit/schematics";
import { addPackageToPackageJsonFactory } from "../../utils/package";

export function installSchematicsDependencies(
  host: Tree,
  onlySchematics = false
): void {
  const addPackageToPackageJson = addPackageToPackageJsonFactory(
    host,
    "devDependencies"
  );

  let deps = [
    {
      name: "cpx",
      version: "^1.5.0",
    },
    {
      name: "jsonc-parser",
      version: "^3.1.0",
    },
  ];

  if (!onlySchematics) {
    const semanticReleaseDeps = [
      {
        name: "@semantic-release/changelog",
        version: "^6.0.1",
      },
      {
        name: "@semantic-release/git",
        version: "^10.0.1",
      },
      {
        name: "semantic-release",
        version: "^19.0.3",
      },
    ];
    deps = deps.concat(semanticReleaseDeps);
  }

  deps.forEach((dep) => {
    addPackageToPackageJson(dep.name, dep.version);
  });
}
