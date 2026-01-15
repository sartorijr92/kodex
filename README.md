# 📝 Kodex Todo

Uma aplicação moderna e elegante de Todo List desenvolvida com React, TypeScript e Tailwind CSS, otimizada para MacBook M4 Air.

![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-06B6D4)

## ✨ Funcionalidades

- ✅ Adicionar, editar e deletar tarefas
- 🎯 Sistema de prioridades (Baixa, Média, Alta)
- 📝 Descrições opcionais para tarefas
- 🔍 Filtros (Todas, Ativas, Concluídas)
- 💾 Persistência automática com localStorage
- 🎨 Interface moderna e responsiva
- ⚡ Performance otimizada para M4
- 🌈 Design com gradientes suaves

## 🚀 Instalação

### Pré-requisitos

- Node.js 16+ (recomendado: 18+)
- npm ou yarn

### Passos para instalar

1. **Clone ou navegue até o diretório do projeto:**

```bash
cd /Users/juniorsartori/Projects/Others/kodex-gh
```

2. **Instale as dependências:**

```bash
npm install
```

3. **Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

4. **Abra no navegador:**

O aplicativo estará rodando em `http://localhost:5173`

## 📦 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run preview` - Preview da build de produção
- `npm run lint` - Executa o linter

## 🏗️ Estrutura do Projeto

```
kodex-gh/
├── src/
│   ├── components/        # Componentes React
│   │   ├── AddTodo.tsx   # Formulário de adicionar tarefa
│   │   ├── TodoItem.tsx  # Item individual da lista
│   │   └── FilterBar.tsx # Barra de filtros
│   ├── hooks/            # Custom hooks
│   │   └── useTodos.ts   # Hook de gerenciamento de tarefas
│   ├── types/            # Definições de tipos TypeScript
│   │   └── todo.ts       # Tipos de Todo
│   ├── App.tsx           # Componente principal
│   ├── main.tsx          # Ponto de entrada
│   └── index.css         # Estilos globais
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 🎨 Tecnologias Utilizadas

- **React 18** - Framework UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS utility-first
- **Lucide React** - Ícones modernos
- **LocalStorage API** - Persistência de dados

## 💡 Como Usar

### Adicionar uma Tarefa

1. Digite o título da tarefa no campo de entrada
2. (Opcional) Clique no campo para expandir e adicionar descrição e prioridade
3. Clique em "Adicionar" ou pressione Enter

### Gerenciar Tarefas

- **Marcar como concluída:** Clique no círculo à esquerda da tarefa
- **Editar:** Clique no ícone de lápis
- **Deletar:** Clique no ícone de lixeira
- **Filtrar:** Use os botões "Todas", "Ativas" ou "Concluídas"
- **Limpar concluídas:** Clique em "Limpar concluídas" quando houver tarefas concluídas

## 🎯 Funcionalidades Detalhadas

### Sistema de Prioridades

- **Baixa** (Verde): Tarefas de menor urgência
- **Média** (Amarela): Tarefas de urgência normal
- **Alta** (Vermelha): Tarefas urgentes e importantes

### Persistência de Dados

Todas as tarefas são automaticamente salvas no localStorage do navegador. Seus dados permanecerão salvos mesmo após fechar o navegador.

### Interface Responsiva

A interface se adapta perfeitamente a diferentes tamanhos de tela, funcionando bem tanto em desktop quanto em dispositivos móveis.

## 🔧 Personalização

### Cores

Edite o arquivo `tailwind.config.js` para personalizar o esquema de cores:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Personalize aqui
      },
    },
  },
}
```

## 📝 Licença

Este projeto é de código aberto e está disponível gratuitamente.

## 🤝 Contribuindo

Sinta-se à vontade para abrir issues e pull requests!

## 📱 Compatibilidade

- ✅ Chrome/Edge (últimas versões)
- ✅ Firefox (últimas versões)
- ✅ Safari (últimas versões)
- ✅ Otimizado para MacBook M4 Air

---

Desenvolvido com ❤️ para MacBook M4 Air
