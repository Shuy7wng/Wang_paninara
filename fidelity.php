<?php
session_start();
$messaggio = '';
if($_SERVER['REQUEST_METHOD']==='POST'){
    $codice = trim($_POST['codice']);
    $codici_validi = file('codici.txt', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

    if(in_array($codice, $codici_validi)){
        $_SESSION['sconto'] = 0.2;
        $messaggio = "Codice valido! Sconto 20% applicato.";
    } else {
        $_SESSION['sconto'] = 0;
        $messaggio = "Codice non valido.";
    }
}
?>

<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<title>Fidelity</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
  <div class="header-content">
    <img src="logo.png" alt="Logo" class="logo">
    <h1>Fidelity Card</h1>
  </div>
</header>

<div class="layout">
  <aside class="sidebar">
    <nav>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="#">Panini</a></li>
      </ul>
    </nav>
  </aside>

  <main>
    <h2>Inserisci il tuo codice fidelity</h2>
    <form method="post">
      <input type="text" name="codice" required placeholder="Codice Fidelity">
      <button type="submit" class="btn-conferma">Verifica</button>
    </form>
    <?php if($messaggio) echo "<p>$messaggio</p>"; ?>
    <a href="carrello.php" class="btn-conferma">Torna al carrello</a>
  </main>
</div>
</body>
</html>
