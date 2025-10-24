export abstract class BaseShape {
  constructor() {
  }

  public abstract getArea(): Promise<number>;

  public abstract getPerimeter(): Promise<number>;

  public abstract getType(): string;

  public abstract getParameters(): Record<string, number>;
}
