import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({
  name: 'ProductSpecs',
  async: false,
})
export class ProductSpecs implements ValidatorConstraintInterface {
  acceptedSpecs = [
    'ram',
    'processor',
    'ssd',
    'hdd',
    'brand',
    'model',
    'color',
    'weight',
    'dimensions',
    'material',
    'capacity',
    'power',
    'voltage',
    'warranty',
    'condition',
    'chip',
    'year',
    'other_features',
    // we can support more specs as the application grows
  ];

  validate(specs: Record<string, string>) {
    const keys = Object.keys(specs);

    // Si aucun "spec" n'est fourni, on considère que c'est valide
    if (keys.length === 0) return true;

    // On vérifie que chaque clé est autorisée ET que la valeur n'est pas vide
    return keys.every(
      (key) =>
        this.acceptedSpecs.includes(key) &&
        specs[key].trim() !== '',
    );
  }

  defaultMessage() {
    return 'Product specs must be a valid object with supported specs';
  }
}
