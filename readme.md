# Studiius — login com Supabase

Projeto inicial em HTML, CSS e JavaScript com:
- Cadastro por e-mail e senha
- Confirmação de e-mail (configurável no Supabase)
- Login real com Supabase Auth
- Sessão persistente
- Perfil em PostgreSQL com Row Level Security
- Recuperação de senha por e-mail
- Tela para definir nova senha após abrir o link

## 1. Criar o projeto Supabase
1. Crie um projeto em https://supabase.com/
2. Em Project Settings > API, copie a Project URL e a chave publishable.
3. Abra `js/config.js` e substitua:
   - `COLE_AQUI_SUA_PROJECT_URL`
   - `COLE_AQUI_SUA_CHAVE_PUBLISHABLE`
4. Nunca use a chave `service_role` no navegador.

## 2. Criar a tabela de perfil
1. No painel do Supabase, abra SQL Editor.
2. Cole e execute todo o conteúdo de `sql/schema.sql`.
3. A tabela `profiles` será criada com RLS; cada pessoa só poderá ler/alterar o próprio perfil.

## 3. Configurar URLs de autenticação
No painel Supabase, abra Authentication > URL Configuration.
Para desenvolvimento, adicione à lista Redirect URLs o endereço exato usado pelo Live Server, por exemplo:
- `http://127.0.0.1:5500/**`
- `http://localhost:5500/**`

O endereço real depende da porta que o Live Server mostrar. Configure também Site URL para o endereço local que você está usando. Em produção, substitua pelos endereços HTTPS do site publicado.

## 4. Configurar e-mail
Em Authentication > Providers > Email, mantenha a confirmação de e-mail habilitada para validar os cadastros.
O serviço de e-mail padrão do Supabase tem limites baixos e é destinado a testes. Para produção, configure um provedor SMTP próprio em Authentication > SMTP Settings. Confira também Authentication > Email Templates para personalizar os e-mails.

## 5. Executar
Abra a pasta no VS Code e rode `index.html` com Live Server. Não abra o HTML por `file://`, porque os redirecionamentos de autenticação precisam de uma origem HTTP.

## 6. Testar o fluxo
1. Cadastre-se com um e-mail seu que você possa acessar.
2. Confirme o endereço pelo e-mail recebido.
3. Entre com e-mail e senha.
4. Saia e teste novamente o login.
5. Use "Esqueceu sua senha?", abra o link recebido no mesmo navegador e defina uma nova senha.

## Segurança
- A chave publishable/anon pode ficar no frontend; a `service_role` nunca.
- Nunca salve senhas em `localStorage`, `sessionStorage` ou na tabela `profiles`.
- Não desative RLS na tabela de perfis.
- O e-mail padrão do Supabase pode ter limites de envio; configure SMTP para uso real.
- Publique o site em HTTPS antes de disponibilizá-lo ao público.

Este é um ponto de partida funcional para autenticação. Antes de produção, configure SMTP, domínio, URLs de produção, políticas de privacidade e testes de segurança.