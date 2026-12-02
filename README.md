<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
  <img src="assets/header-light.svg" width="100%" alt="João Pedro Carvalho. Systems developer, backend and AI. Minas Gerais, Brazil.">
</picture>

I'm a systems developer focused on backend and artificial intelligence. At [mgCode](https://mgcode.com.br/) I lead the AI work on a radiology and telemedicine platform. Outside work I build my own software: a tool for coding agents, a Windows terminal, a language for games and a horror game.

[Portfolio](https://joaopedrocarvalho.vercel.app/) · [Português](https://joaopedrocarvalho.vercel.app/pt/) · [Email](mailto:joaopedro7281818@gmail.com)

## Projects

**[Nanachi Remote](https://github.com/j-carv/nanachi-remote-control)** · open source, v1.0.1 · [website](https://nanachi.vercel.app/)<br>
Control coding agents on a PC from a phone. A React PWA talks over Tailscale to a Fastify daemon on the PC, which drives Codex, Claude and OMP through ACP. Sessions and memory stay in SQLite on your own machine.

**Rusty** · in development, private<br>
A native Windows terminal written in Rust, with hand-written Win32 and GDI bindings and no external dependencies in the core packages. Tabs, split panes, incremental search and PowerShell integration.

**Carbide** · early development, private<br>
A language and tools for games with native execution. `.cbd` uses a subset of TypeScript syntax with types such as `u32` and `f32`, is statically analyzed and compiles to C23.

**Mascot horror game** · in development<br>
An episodic game in Unreal Engine 5.9, developed solo. The first chapter is planned for the second half of 2027 and will be free.

## Work

**mgCode** · Systems Developer, leading AI work · Nov 2025 to present

- Voice reporting: dictation transcribed into structured reports, with vector search over anonymized reports so the model follows each physician's vocabulary and format.
- AI pre-reporting across several model providers, with a Rust library that lets the model manipulate exam images as in a viewer.
- A web DICOM viewer, DICOM study integration, and research on vision models for anomaly detection.

## Stack

**Backend** · C#, .NET, ASP.NET, TypeScript, NestJS, PostgreSQL, SQLite<br>
**AI and machine learning** · Python, PyTorch, NumPy, LLMs, RAG, ACP, MCP, Whisper<br>
**Native software and games** · Rust, C++, Go, Unreal Engine, Lua / Luau<br>
**Medical imaging** · DICOM, DICOMweb, Cornerstone3D<br>
**Interfaces** · React, Electron, Tauri<br>
**Infrastructure** · Docker, Linux
