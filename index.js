import express from 'express';

const host = '0.0.0.0';
const porta = 3000;

const app = express();
app.use(express.urlencoded({extended: true}));
var listaProduto=[];
app.use(express.static("public"));

app.get('/', (req, res) => {
    res.write(`
        <!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Painel Administrador</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">

<style>

body{
    margin:0;
}

.menu{
    width:220px;
    height:100vh;
    background:#388E3C;
    color:white;
    position:fixed;
}

.menu h4{
    text-align:center;
    padding:20px;
}

.menu a{
    display:block;
    color:white;
    padding:15px;
    text-decoration:none;
}

.menu a:hover{
    background: rgb(46, 125, 50);
}

.conteudo{
    margin-left:220px;
    padding:30px;
}

.form-box{
    max-width:500px;
}

</style>

</head>

<body>


<div class="menu">

<h4>Administrador</h4>

<a href="/" onclick="mostrarCadastro()">Cadastrar Produto</a>
<a href="/listaProduto">Lista de Produtos</a>
<a href="#">Relatórios</a>

</div>

<div class="conteudo">

<h2>Painel Administrativo</h2>

<div id="cadastroProduto" style="display:none">

<h4 class="mt-4">Cadastro de Produto</h4>

<form class="form-box" method="POST" action="/cadastro">

<div class="mb-3">
<label class="form-label">Nome do Produto</label>
<input type="text" class="form-control" required name ="nome">
</div>

<div class="mb-3">
<label class="form-label">Categoria</label>

<select class="form-select form-select-sm" name="categoria" required>

<option value="" selected disabled>Selecione a categoria</option>
<option>Carnes e Aves</option>
<option>Peixes e Frutos do Mar</option>
<option>Laticínios</option>
<option>Frutas, Verduras e Legumes</option>
<option>Padaria e Confeitaria</option>
<option>Enlatados e Conservas</option>
<option>Massas e Grãos</option>
<option>Biscoitos e Snacks</option>
<option>Temperos e Condimentos</option>
<option>Bebidas</option>
<option>Doces e Chocolates</option>
<option>Congelados</option>
<option>Limpeza</option>
<option>Higiene Pessoal</option>
<option>Pet Shop</option>
<option>Bebê</option>

</select>

</div>

<div class="mb-3">
<label class="form-label">Preço</label>
<input type="number" class="form-control" required name = "preco">
</div>

<div class="mb-3">
<label class="form-label">Quantidade</label>
<input type="number" class="form-control" required name = "quant">
</div>

<button class="btn btn-success">Cadastrar Produto</button>

</form>

</div>

</div>
</div>
</div>


<script>

function mostrarCadastro(){

document.getElementById("cadastroProduto").style.display = "block"
}

</script>

</body>
</html>
        
        `)
        res.end();
})

app.post("/cadastro", (req, res) => {

const id = listaProduto.length + 1
const nome = req.body.nome
const preco = req.body.preco
const quant = req.body.quant
const categoria = req.body.categoria

if(nome=="" || preco=="" || quant=="" || categoria==""){
    
    res.send(`<script>
    alert("Preencha todos os campos!")
    window.location.href="/"
    </script>`)

    return
}

listaProduto.push({
    id,
    nome: nome,
    categoria: categoria,
    preco: preco,
    quant: quant
})

res.redirect("/listaProduto")

})

app.get("/listaProduto", (req, res) => {
    res.write(`
           <!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Painel Administrador</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">

<style>

body{
    margin:0;
}

.menu{
    width:220px;
    height:100vh;
    background:#388E3C;
    color:white;
    position:fixed;
}

.menu h4{
    text-align:center;
    padding:20px;
}

.menu a{
    display:block;
    color:white;
    padding:15px;
    text-decoration:none;
}

.menu a:hover{
    background: rgb(46, 125, 50);
}

.conteudo{
    margin-left:220px;
    padding:30px;
}

.form-box{
    max-width:500px;
}

</style>

</head>

<body>


<div class="menu">

<h4>Administrador</h4>

<a href="#" onclick="mostrarCadastro()">Cadastrar Produto</a>
<a href="/listaProduto">Lista de Produtos</a>
<a href="#">Relatórios</a>

</div>

<div class="conteudo">
<!--lista de produtos-->
<div class="conteudo">
<div id="listaProduto" >

<h4 class="mt-4">Lista produto</h4>

<table class="table table-striped">
     <thead>
    <tr>
        <th>ID</th>
        <th>Nome</th>
        <th>Categoria</th>
        <th>Preço</th>
        <th>Quantidade</th>
        <th>Ação</th>
    </tr>
    </thead>
    <tbody>
      `)
if (listaProduto.length === 0) {
        res.write(`
            <tr>
                <td colspan="4" class="text-muted">
                    Nenhum produto cadastrado ainda.
                </td>
            </tr>
        `);
    } else {
        for (let i=0; i<listaProduto.length;i++) {
            const produto = listaProduto[i];
            res.write(`
                <tr>
                 <td>${produto.id}</td>
                    <td>${produto.nome}</td>
                    <td>${produto.categoria}</td>
                    <td>${produto.preco}</td>
                    <td>${produto.quant}</td>
                    <td>
                    <a href="/excluir/${i}">
                <button class="btn btn-danger btn-sm">
                Excluir
                </button>
            </a>

                    </td>
                </tr>
            `);
        }
    }
res.write(`
        </tbody>
        </table>
</div>

<button class="btn btn-success" onclick="window.location.href='/'">
    Novo Cadastro
</button>

</div>
        </div>
        </body>
        </html>
`)
res.end();

})

app.listen(porta, host, () => {
    console.log(`Servidor rodando em http://${host}:${porta}`)
})