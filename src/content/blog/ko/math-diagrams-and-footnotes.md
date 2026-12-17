---
title: "수식, 다이어그램, 긴 글을 위한 노트"
description: "KaTeX, Mermaid 다이어그램, 각주, 자동 목차를 확인하기 위한 짧은 서식 테스트입니다."
pubDate: 2026-12-18
tags: ["메타", "글쓰기"]
lang: "ko"
category: "engineering"
translationKey: "math-diagrams-and-footnotes"
---

이 글은 이 사이트의 기술 문서 작성 환경을 확인하기 위한 작은 서식 테스트입니다. 수식, 다이어그램, 코드, 각주, 그리고 자동으로 생성되는 목차를 다룹니다.

## 인라인 수식과 별도 수식

인라인 수식은 KaTeX로 렌더링됩니다. 예를 들어 $e^{i\pi} + 1 = 0$ 이나 $f(x) = x^2$ 처럼 쓸 수 있습니다.

별도 수식도 지원합니다.

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

## Mermaid 다이어그램

`mermaid`로 표시한 코드 블록은 다이어그램으로 렌더링됩니다.

```mermaid
flowchart LR
  A[Source code] --> B[Frontend]
  B --> C[Intermediate representation]
  C --> D[Analysis pass]
  D --> E[Result]
```

## 코드 블록

일반 코드 블록은 구문 강조를 유지하며, 가독성을 위해 IBM Plex Mono를 사용합니다.

```rust
fn main() {
    let numbers = [1, 2, 3];
    let total: i32 = numbers.iter().sum();
    println!("total = {total}");
}
```

## 표와 각주

GitHub Flavored Markdown 표도 지원합니다.

| 구성 요소 | 역할 |
| --- | --- |
| KaTeX | 수식 표기 |
| Mermaid | 다이어그램 |
| Pagefind | 전문 검색 |

각주는 문장 끝에 이렇게 붙일 수 있습니다.[^note]

[^note]: 이 각주는 글 끝의 작은 참고 영역으로 렌더링됩니다.

## 읽기 모드

글 상단의 **읽기 모드** 버튼을 누르면 긴 문서를 읽는 동안 사이드바와 배경 패턴을 숨길 수 있습니다. 설정은 이 브라우저에 기억됩니다.
