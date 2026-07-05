# typescript-utils

Biblioteca utilitária para TypeScript inspirada no estilo de classes estáticas do Apache Commons.

## Instalação

```bash
npm install @your-scope/typescript-utils
```

## Uso

```ts
import {
  ArrayUtils,
  NumberUtils,
  ObjectUtils,
  StringUtils
} from "@your-scope/typescript-utils";

StringUtils.isBlank("   ");
NumberUtils.clamp(20, 0, 10);
ObjectUtils.isEmpty({});
ArrayUtils.unique([1, 1, 2, 3]);
```

## API inicial

- `StringUtils`
- `NumberUtils`
- `ObjectUtils`
- `ArrayUtils`

## Publicação

Antes de publicar, ajuste os campos `name`, `author`, `repository`, `homepage` e `bugs` no `package.json`.
