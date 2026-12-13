# dsh-mail-mcp

Почта (IMAP/SMTP) для агента в DeepSeek Harness.

## Установка

    dsh plugin --profile web add github:BARIN-SOURCE/dsh-mail-mcp

Перезапустите `dsh web`. Нужны Node.js 24.9+, pnpm и git.

## Привязка ящика

Напишите агенту: «привяжи почту name@gmail.com». Он даст локальную ссылку: откройте её и введите пароль приложения. Пароль не попадает в чат.

Пароль хранится в системном хранилище (Windows, macOS) или в `~/.dsh-mail-mcp/accounts.json` с правами 0600 (Linux).

## Инструменты

link_mailbox, unlink_mailbox, list_accounts, list_folders, search_mail, read_mail, mark_read, send_mail

## Ограничения

- Отправка включается галочкой при привязке.
- Outlook/Hotmail требуют OAuth и не поддерживаются.
- Ссылка привязки открывается только на том компьютере, где запущен харнесс.
