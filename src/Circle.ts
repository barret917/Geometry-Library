import { BaseShape } from './types';

export class Circle extends BaseShape {
  private _radius: number;

  constructor(radius: number) {
    super();
    
    if (radius <= 0) {
      throw new Error('Circle radius must be a positive number');
    }
    
    this._radius = radius;
  }

  public async getArea(): Promise<number> {
    return Math.PI * this._radius * this._radius;
  }

  public async getPerimeter(): Promise<number> {
    return 2 * Math.PI * this._radius;
  }

  public getType(): string {
    return 'circle';
  }

  public getParameters(): Record<string, number> {
    return {
      radius: this._radius
    };
  }
}
