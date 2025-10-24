import { BaseShape } from './types';

export class Rectangle extends BaseShape {
  private _width: number;
  private _height: number;

  constructor(width: number, height: number) {
    super();
    
    if (width <= 0 || height <= 0) {
      throw new Error('Rectangle dimensions must be positive numbers');
    }
    
    this._width = width;
    this._height = height;
  }

  public async getArea(): Promise<number> {
    return this._width * this._height;
  }

  public async getPerimeter(): Promise<number> {
    return 2 * (this._width + this._height);
  }

  public getType(): string {
    return 'rectangle';
  }

  public getParameters(): Record<string, number> {
    return {
      width: this._width,
      height: this._height
    };
  }
}
