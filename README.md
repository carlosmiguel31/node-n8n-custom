# 🎲 Random Node para n8n
Este projeto adiciona um **node personalizado ao n8n** que gera números aleatórios usando a API do [Random.org](https://www.random.org/).
A ideia é simples: você informa o valor mínimo e máximo, e o node retorna um número aleatório dentro desse intervalo perfeito para sorteios, amostragens ou qualquer automação que precise de aleatoriedade.

# ✨ O que este node faz
* **Gera números aleatórios** usando Random.org (resultado mais “verdadeiro” do que o `Math.random()`).

* Você define:
   * Valor mínimo.
   * Valor máximo.

* Validações automáticas:
   * Ambos precisam ser números.
   * `Min` não pode ser maior que `Max`.
* Retorna:
   * randomNumber -> o número sorteado.
   * _raw -> a resposta original da API.
   * Em caso de erro, traz a mensagem e os parâmetros usados.

# 🛠 Como rodar 
**1. Clonar o projeto**
```
git clone https://github.com/carlosmiguel31/node-n8n-custom.git
cd node-n8n-custom
```
# 2. Instalar dependências
```
cd node-src
npm install
```
# 3. Compilar o código TypeScript
```
npm run build
```
O build gera o arquivo `dist/Random.node.js`
Esse arquivo precisa estar disponível na pasta que o n8n lê para nós customizados (já configurado no `docker-compose.yml`).

# 4. Subir o ambiente
```
docker-compose up -d
```
O n8n vai rodar em: [http://localhost:5678](http://localhost:5678)

# ⚙️ Usando no n8n
* Abra o editor do n8n.
* Procure pelo node Random.
* Defina os valores de Min e Max.
* Rode o fluxo e veja o número sorteado.

# 📌 Exemplo rápido
Entrada:
```
{
  "min": 1,
  "max": 100
}
```
Saída:
```
{
  "randomNumber": 9,
  "_raw": "9"
}
```
Saída com erro (Min > Max):
```
{
  "error": "Min não pode ser maior que Max.",
  "min": 15,
  "max": 5
}
```