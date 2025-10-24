import { BaseShape } from './types';

export class Triangle extends BaseShape {
  private _sideA: number;
  private _sideB: number;
  private _sideC: number;

  constructor(sideA: number, sideB: number, sideC: number) {
    super();
    
    if (!this.isValidTriangle(sideA, sideB, sideC)) {
      throw new Error('Invalid triangle: sum of any two sides must be greater than the third side');
    }
    
    this._sideA = sideA;
    this._sideB = sideB;
    this._sideC = sideC;
  }

  public async getArea(): Promise<number> {
    const s = (await this.getPerimeter()) / 2;
    return Math.sqrt(s * (s - this._sideA) * (s - this._sideB) * (s - this._sideC));
  }

  public async getPerimeter(): Promise<number> {
    return this._sideA + this._sideB + this._sideC;
  }

  public getType(): string {
    return 'triangle';
  }

  public getParameters(): Record<string, number> {
    return {
      sideA: this._sideA,
      sideB: this._sideB,
      sideC: this._sideC
    };
  }

  private isValidTriangle(a: number, b: number, c: number): boolean {
    if (a <= 0 || b <= 0 || c <= 0) {
      return false;
    }
    
    return a + b > c && a + c > b && b + c > a;
  }
}
