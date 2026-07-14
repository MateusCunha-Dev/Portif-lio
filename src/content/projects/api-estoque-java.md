---
title: "API de Gestão de Estoque com Spring Boot"
summary: "API REST para controle de estoque com autenticação JWT, testada com JUnit e documentada com Swagger."
category: "Backend"
stack: ["Java", "Spring Boot", "PostgreSQL", "JUnit"]
coverImage: "/images/projeto-estoque-api.png"
githubUrl: "https://github.com/seu-usuario/estoque-api"
featured: true
order: 2
---

## O problema

Contexto do sistema: que domínio de negócio a API resolve, que operações ela expõe
(CRUD de produtos, movimentação de estoque, alertas de estoque baixo, etc).

## A arquitetura

Explique as camadas (Controller / Service / Repository), o modelo de dados e
decisões de design (ex: por que JWT, por que PostgreSQL). Se tiver um diagrama
de arquitetura ou modelo entidade-relacionamento, insira a imagem aqui.

```java
@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {
    @GetMapping("/{id}")
    public ResponseEntity<ProdutoDTO> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(produtoService.buscarPorId(id));
    }
}
```

## Testes e qualidade

Cobertura de testes com JUnit/Mockito, principais casos testados.

## Stack utilizada

Java · Spring Boot · PostgreSQL · JUnit · Swagger

[Ver código completo no GitHub →](https://github.com/seu-usuario/estoque-api)
