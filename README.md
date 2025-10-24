
# Geometry Library

geometry shapes library

## Install

```bash
npm install geometry-library
```

## Use

```typescript
import { Rectangle, Triangle, Circle } from 'geometry-library';

const rect = new Rectangle(10, 5);
const area = await rect.getArea();
const perimeter = await rect.getPerimeter();
const params = rect.getParameters();
const type = rect.getType();

const triangle = new Triangle(3, 4, 5);
const triangleArea = await triangle.getArea();

const circle = new Circle(5);
const circleArea = await circle.getArea();
```

## Build

```bash
npm install
npm run build
```