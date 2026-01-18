# Conversor PDF - 100% Browser

Um conversor de PDF completo que roda **100% no navegador**, sem backend e sem enviar arquivos para servidores externos.

## Funcionalidades

- **Converte Imagens para PDF** (JPG, PNG, WEBP)
- **Merge de PDFs** - Combine múltiplos arquivos PDF em um único documento
- **Converte TXT para PDF** - Transforme arquivos de texto em PDF formatado
- **Preview Visual** - Visualize todos os arquivos antes da conversão
- **Drag & Drop** - Reordene arquivos arrastando e soltando
- **Controles Avançados**:
  - Qualidade de imagem (baixa, média, alta)
  - Orientação da página (retrato ou paisagem)
  - Margens personalizáveis
- **Temas Dinâmicos** (Claro, Escuro, Roxo)
- **100% Privado** - Todo processamento é local, nenhum arquivo sai do seu computador

## Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **Tailwind CSS** - Estilização moderna e responsiva
- **JavaScript** (Vanilla) - Lógica de negócio
- **jsPDF** - Criação de documentos PDF
- **pdf-lib** - Manipulação e merge de PDFs
- **SortableJS** - Drag and drop para reordenação

## Como Usar

### 1. Instalação

Nenhuma instalação é necessária! Basta abrir o arquivo `index.html` no seu navegador.

```bash
# Clone ou baixe o projeto
cd conversor-pdf

# Abra o index.html no navegador
# Você pode usar um servidor local como:
python -m http.server 8000
# ou
npx serve
```

### 2. Upload de Arquivos

- Clique em "Selecionar Arquivos" ou arraste e solte arquivos na área de upload
- Arquivos suportados: JPG, PNG, WEBP, PDF, TXT

### 3. Configurar Conversão

Ajuste as configurações conforme necessário:

- **Qualidade da Imagem**: Escolha entre baixa, média ou alta
- **Orientação**: Retrato (vertical) ou Paisagem (horizontal)
- **Margens**: Defina o espaçamento em milímetros (0-50mm)

### 4. Reordenar Arquivos

- Arraste os cards de preview usando o ícone de drag (≡) no canto superior esquerdo
- A ordem dos cards define a ordem das páginas no PDF final

### 5. Converter

- Clique em "Converter para PDF"
- Aguarde o processamento
- O arquivo será baixado automaticamente

## Estrutura do Projeto

```
conversor-raiz/
├── index.html          # Interface principal
├── app.js              # Lógica da aplicação
└── README.md           # Documentação
```

## Recursos Técnicos

### Conversão de Imagens

- Suporte nativo para JPG e PNG via pdf-lib
- Conversão de WEBP usando Canvas API
- Redimensionamento automático para caber na página
- Preservação da proporção da imagem
- Controle de qualidade JPEG

### Merge de PDFs

- Importação de páginas de múltiplos PDFs
- Preservação da formatação original
- Suporte para PDFs com diferentes tamanhos de página

### Conversão de TXT

- Quebra automática de linha
- Paginação automática quando o texto excede uma página
- Formatação consistente
- Preservação de quebras de linha do arquivo original

### Performance

- Processamento assíncrono
- Preview eficiente com FileReader API
- Limpeza automática de URLs temporárias
- Indicador de loading durante conversão

## Compatibilidade

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## Segurança e Privacidade

Todo o processamento acontece localmente no navegador:

- Nenhum arquivo é enviado para servidores externos
- Nenhuma conexão de rede é feita durante a conversão
- Seus arquivos permanecem 100% privados
- Sem coleta de dados ou analytics

## Melhorias Futuras

Possíveis adições ao projeto:

- [ ] Compressão de PDF
- [ ] Rotação de páginas individuais
- [ ] Adição de marcas d'água
- [ ] Criptografia de PDF
- [ ] OCR (reconhecimento de texto em imagens)
- [ ] Conversão de mais formatos (DOCX, XLSX)
- [ ] Preview de PDF antes do download
- [ ] Edição de metadados do PDF

## Licença

Este projeto é de código aberto e está disponível para uso pessoal e comercial.

## Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:

- Reportar bugs
- Sugerir novas funcionalidades
- Melhorar a documentação
- Enviar pull requests

## Autor

Desenvolvido com foco em UX, performance e experiência do usuário.

---

**100% Browser | Zero Backend | Privacidade Total**
