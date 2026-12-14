<?php
declare(strict_types=1);

const RECIPIENT = 'dukictihomir@yahoo.com';
const SENDER = 'kafanakodtruca@kafanakodtruca.rs';

function respond(int $status, string $message): void
{
    http_response_code($status);
    header('Cache-Control: no-store');
    if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false) {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(['ok' => $status === 200, 'message' => $message], JSON_UNESCAPED_UNICODE);
    } else {
        header('Content-Type: text/html; charset=UTF-8');
        echo '<!doctype html><html lang="sr-Latn"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            . '<title>Kafana kod Truca</title><body><main><p>' . htmlspecialchars($message, ENT_QUOTES, 'UTF-8')
            . '</p><p><a href="index.html">Nazad na početnu</a></p></main></body></html>';
    }
    exit;
}

function field(string $name, int $limit, bool $required = true, bool $multiline = false): string
{
    $value = $_POST[$name] ?? '';
    $format = $multiline ? '/\A[\P{Cc}\r\n\t]*\z/u' : '/\A\P{Cc}*\z/u';
    if (!is_string($value) || preg_match($format, $value) !== 1) {
        respond(422, 'Proverite unete podatke.');
    }

    $value = trim($value);
    if (($required && preg_match('/\S/u', $value) !== 1)
        || preg_match('/\A.{0,' . $limit . '}\z/us', $value) !== 1) {
        respond(422, 'Proverite unete podatke.');
    }
    return $value;
}

function holidayPhone(string $value): string
{
    if (preg_match('~\A\+?[0-9\s()./\-]+\z~u', $value) !== 1) {
        respond(422, 'Unesite ispravan broj telefona.');
    }

    $compact = preg_replace('~[\s()./\-]~u', '', $value);
    $number = preg_replace('/\A00/', '+', $compact);
    if (preg_match('/\A(?:\+381|0)([1-6][0-9]{7,9})\z/', $number, $parts)) {
        return '+381' . $parts[1];
    }
    if (strncmp($number, '+381', 4) === 0
        || !preg_match('/\A\+(?!([0-9])\1+\z)[1-9][0-9]{6,14}\z/', $number)) {
        respond(422, 'Unesite ispravan broj telefona.');
    }
    return $number;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'Upit pošaljite preko obrasca na sajtu.');
}
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') {
    respond(403, 'Upit pošaljite preko obrasca na sajtu.');
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 32768) {
    respond(413, 'Poruka je predugačka.');
}
if (($_POST['website'] ?? '') !== '') {
    respond(200, 'Upit je poslat.');
}

$type = field('form_type', 20);
$replyTo = '';
if ($type === 'holiday') {
    $holiday = field('praznik', 30);
    $dish = field('jelo', 40);
    $quantity = field('kilogrami', 15);
    if (!in_array($holiday, ['Nova godina', 'Božić'], true)
        || !in_array($dish, ['Praseće pečenje', 'Jagnjeće pečenje', 'Roštilj'], true)
        || !preg_match('/\A(?:0*[1-9][0-9]*(?:[.,][0-9]+)?|0*[.,][0-9]*[1-9][0-9]*)\z/', $quantity)) {
        respond(422, 'Proverite praznik, vrstu jela i količinu.');
    }

    $subject = 'Praznična rezervacija – Kafana kod Truca';
    $name = field('ime', 60) . ' ' . field('prezime', 60);
    $phone = holidayPhone(field('telefon', 40));
    $quantity = str_replace('.', ',', $quantity);
    $lines = ["Praznik: $holiday", "Vrsta jela: $dish", "Količina: $quantity kg", "Ime i prezime: $name", "Telefon: $phone"];
} elseif ($type === 'reservation' || $type === 'contact') {
    $name = field('name', 100);
    $replyTo = field('email', 254);
    if (!filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
        respond(422, 'Unesite ispravnu imejl adresu.');
    }
    $lines = ["Ime i prezime: $name", "Imejl: $replyTo"];

    if ($type === 'reservation') {
        $date = field('date', 10);
        $time = field('time', 5);
        $guests = field('brojLjudi', 12);
        if (!preg_match('/\A([0-9]{4})-([0-9]{2})-([0-9]{2})\z/', $date, $parts)
            || !checkdate((int) $parts[2], (int) $parts[3], (int) $parts[1])
            || !preg_match('/\A(?:0[7-9]|1[0-9]|2[01]):[0-5][0-9]\z|\A22:00\z/', $time)
            || !preg_match('/\A[1-9][0-9]*\z/', $guests)) {
            respond(422, 'Proverite datum, vreme i broj osoba.');
        }
        $subject = 'Upit za rezervaciju – Kafana kod Truca';
        $lines[] = "Datum i vreme: {$parts[3]}.{$parts[2]}.{$parts[1]}. u $time";
        $lines[] = "Broj osoba: $guests";
        $lines[] = 'Telefon: ' . field('telefon', 40, false);
        $lines[] = 'Napomena: ' . field('message', 2000, false, true);
    } else {
        $subject = 'Kontakt poruka – Kafana kod Truca';
        $lines[] = 'Naslov: ' . field('subject', 150);
        $lines[] = 'Poruka: ' . field('message', 2000, true, true);
    }
} else {
    respond(422, 'Izaberite obrazac na sajtu.');
}

$headers = [
    'From' => 'Kafana kod Truca <' . SENDER . '>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
if ($replyTo !== '') {
    $headers['Reply-To'] = $replyTo;
}

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$encodedBody = chunk_split(base64_encode(implode("\r\n", $lines)));
if (!function_exists('mail') || !@mail(RECIPIENT, $encodedSubject, $encodedBody, $headers, '-f' . SENDER)) {
    respond(503, 'Slanje nije uspelo. Pokušajte ponovo ili nas pozovite na 063 621 703.');
}

respond(200, 'Upit je poslat.');
