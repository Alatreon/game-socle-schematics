import {
  Rule,
  SchematicContext,
  Tree,
  apply,
  url,
  template,
  move,
  mergeWith,
  MergeStrategy
} from '@angular-devkit/schematics';
import { strings } from '@angular-devkit/core';
import { GameSocleOptions } from './schema';

export function gameSocleSchematics(options: GameSocleOptions): Rule {
  return (tree: Tree, context: SchematicContext) => {
    
    context.logger.info(`Création du projet "${options.name}"...`);

    // Valeurs par défaut
    const defaultLanguage = options.defaultLanguage || 'fr';

    // Variables disponibles dans les templates
    const templateOptions = {
      ...strings,
      ...options,
      defaultLanguage: defaultLanguage
    };

    // Applique les templates
    const templateSource = apply(url('./files'), [
      template(templateOptions),
      move(options.name)
    ]);

    return mergeWith(templateSource, MergeStrategy.Overwrite)(tree, context);
  };
}