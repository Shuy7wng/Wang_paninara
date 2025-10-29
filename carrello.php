<?php
session_start();

$input = json_decode(file_get_contents("php://input"), true);
if($input){
    $_SESSION['carrello'][] = $input;
    echo json_encode(['success'=>true]);
    exit;
}

$carrello = $_SESSION['carrello'] ?? [];
?>

<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<title>Carrello - Panini</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
  <div class="header-content">
    <img src="logo.png" alt="Logo" class="logo">
    <h1>Carrello</h1>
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
    <h2>Il tuo carrello</h2>

    <?php if(empty($carrello)): ?>
      <p>Il carrello è vuoto.</p>
      <a href="index.html" class="btn-conferma">Torna al menù</a>
    <?php else: ?>
      <table border="1" cellpadding="5" cellspacing="0">
        <tr><th>Panino</th><th>Extra</th><th>Prezzo</th></tr>
        <?php foreach($carrello as $item): ?>
        <tr>
          <td><?= htmlspecialchars($item['nome']) ?></td>
          <td><?= !empty($item['extra']) ? implode(", ", $item['extra']) : "-" ?></td>
          <td>€<?= number_format($item['prezzo'],2) ?></td>
        </tr>
        <?php endforeach; ?>
      </table>
      <a href="fidelity.php" class="btn-conferma">Procedi al Fidelity</a>
    <?php endif; ?>
  </main>
</div>
</body>
</html>
