# Padrões do Projeto

## Estrutura de Arquivos

```
src/
├── Components/
│   ├── Modules/     # Componentes específicos de módulos
│   └── Shared/      # Componentes compartilhados
├── Views/
│   ├── Modules/     # Views dos módulos de teste
│   └── Structure/   # Layout principal com sidebar
├── router/          # Configuração de rotas
└── stores/          # Gerenciamento de estado
```

## Convenções de Código

### Vue Components
- **API**: Options API obrigatória
- **Nomenclatura**: PascalCase para componentes
- **Estrutura**: Template → Script → Style

### Estilos
- **Pré-processador**: SCSS
- **Organização**: Arquivo separado com mesmo nome do componente
- **Metodologia**: BEM (Block Element Modifier)
- **Escopo**: Sempre usar `scoped`

Exemplo:
```scss
.component-name {
  &__element {
    // estilos
  }
  
  &--modifier {
    // estilos
  }
}
```

### Rotas
- Módulos devem ser registrados como children de Structure
- Path em lowercase com hífen se necessário

### Novos Módulos
1. Criar arquivo em `Views/Modules/NomeModulo.vue`
2. Criar arquivo de estilo `Views/Modules/NomeModulo.scss`
3. Adicionar rota em `router/index.js`
4. Adicionar link na sidebar em `Structure.vue`

## Exemplo de Novo Módulo

```vue
<template>
  <div class="nome-modulo">
    <h1>Título</h1>
  </div>
</template>

<script>
export default {
  name: 'NomeModulo',
  data() {
    return {}
  }
}
</script>

<style src="./NomeModulo.scss" lang="scss" scoped></style>
```
