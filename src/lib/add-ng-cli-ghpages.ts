import { Rule, SchematicContext, Tree } from "@angular-devkit/schematics";
import { execSync } from "child_process";

export function addAngularCliGhPages(): Rule {
  return (_: Tree, context: SchematicContext) => {
    context.logger.log("info", "⏳ Adding angular-cli-ghpages...");
    execSync("ng add angular-cli-ghpages");
  };
}
