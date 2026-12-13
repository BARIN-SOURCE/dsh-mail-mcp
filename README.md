# dsh-mail-mcp

MCP-сервер почты (IMAP/SMTP) для DeepSeek Harness.

Нужны [uv](https://docs.astral.sh/uv/) и git. 

## Установка

    dsh plugin --profile web add github:BARIN-SOURCE/dsh-mail-mcp

## Привязка ящика (в терминале, пароль приложения)

    uvx --from git+https://github.com/BARIN-SOURCE/dsh-mail-mcp mail-mcp link

## Отправка писем

По умолчанию выключена. Чтобы включить, задайте `MAIL_ALLOW_SEND: '1'` в конфиге сервера `mcp-mail`.
