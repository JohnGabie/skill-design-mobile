# mobile-design

Skill do [Claude Code](https://claude.com/claude-code) para transformar um design web existente numa boa experiência mobile — React mobile-first ou React Native/Expo.

Funciona em quatro passes: **extrair** o design system do repo, **traduzir** os padrões para mobile, **escrever** o código, e **revisar** o resultado.

## Instalação

Uma linha, em qualquer máquina com `git`:

```bash
curl -fsSL https://raw.githubusercontent.com/JohnGabie/skill-design-mobile/main/install.sh | bash
```

Ou manualmente:

```bash
git clone https://github.com/JohnGabie/skill-design-mobile.git ~/.claude/skills/mobile-design
```

No Windows (PowerShell), o destino é `$HOME\.claude\skills\mobile-design`:

```powershell
git clone https://github.com/JohnGabie/skill-design-mobile.git "$HOME\.claude\skills\mobile-design"
```

Reinicie o Claude Code depois. A skill fica disponível em todos os projetos daquela máquina.

## Atualizar

```bash
git -C ~/.claude/skills/mobile-design pull
```

O mesmo `install.sh` também atualiza se a pasta já existir.

## Verificar

Dentro do Claude Code:

```
/mobile-design
```

Se ela aparecer na lista de skills, está instalada.

## Conteúdo

| Arquivo | O que é |
| --- | --- |
| `SKILL.md` | Instruções principais — os quatro passes |
| `references/extract.md` | Como ler o design system do repo |
| `references/translate.md` | Padrões web → padrões mobile |
| `references/react-web.md` | Detalhes de React mobile-first na web |
| `references/react-native.md` | Detalhes de React Native / Expo |
| `evals/` | Fixtures e casos de teste da skill (não é necessário para usar) |
