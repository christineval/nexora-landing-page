/** Immutable presentation models keep content separate from React components. */
export class Feature {
  constructor({ id, title, description, icon }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.icon = icon;
    Object.freeze(this);
  }
}

export class Benefit {
  constructor({ number, title, description }) {
    this.number = number;
    this.title = title;
    this.description = description;
    Object.freeze(this);
  }
}

export class ProcessStep {
  constructor({ number, title, description }) {
    this.number = number;
    this.title = title;
    this.description = description;
    Object.freeze(this);
  }
}
