---
title: "Análise de Churn em Base de Clientes"
summary: "Modelo preditivo para identificar clientes com risco de cancelamento, com dashboard de acompanhamento em Power BI."
category: "Dados"
stack: ["Python", "Pandas", "Scikit-learn", "Power BI"]
coverImage: "/images/projeto-churn.png"
githubUrl: "https://github.com/seu-usuario/churn-prediction"
featured: true
order: 1
---

## O problema

Descreva aqui o contexto de negócio: qual empresa/dataset, qual pergunta precisava ser respondida
e por que isso importa (ex: "a empresa perdia X% de clientes/mês sem entender o motivo").

## A solução

Explique o pipeline: coleta/tratamento de dados, features criadas, modelo escolhido e por quê.
Inclua um diagrama do fluxo se tiver (coloque a imagem em `/public/images/`).

```python
# trecho de código relevante, se quiser mostrar
df["risco_churn"] = modelo.predict_proba(X)[:, 1]
```

## Resultados

Métricas concretas (acurácia, recall, redução estimada de churn) e, se possível,
um print do dashboard final.

## Stack utilizada

Python · Pandas · Scikit-learn · Power BI

[Ver código completo no GitHub →](https://github.com/seu-usuario/churn-prediction)
