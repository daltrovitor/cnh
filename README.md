# CNH do Brasil — Carteira Digital de Trânsito

Aplicativo de demonstração para visualização de prévias da CNH e do CRLV-e com dados armazenados no aparelho.

## Recursos

- **Entrada**: O botão Entrar abre a tela inicial diretamente.
- **Visualização da Habilitação (CNH)**:
  - Frente oficial com foto, assinatura, dados do condutor e brasão da República Federativa do Brasil.
  - Verso oficial com categorias habilitadas (A, B, C, D, E, ACC) e observações (EAR).
  - QR Code de acesso à página de consulta oficial da Senatran no gov.br.
  - Histórico de emissões da CNH e exportação digital.
- **Visualização do Licenciamento (CRLV-e)**:
  - Documento do veículo completo com QR Code Vio, RENAVAM, Placa, Chassi e especificações técnicas.
  - Compartilhamento e exportação digital.
- **Perfil e Armazenamento no Celular**:
  - Edição de foto e dados exclusivamente no Perfil.
  - Persistência em camada dupla: `localStorage` e `IndexedDB` no próprio aparelho celular.
- **PWA & Service Worker**:
  - Suporte completo offline com Service Worker (`public/sw.js`).
  - Cache de telas e documentos para acesso sem conexão com a internet.

## Como Executar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.
