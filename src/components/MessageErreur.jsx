function MessageErreur({ message, onReessayer }) {
  return (
    <div className="message-erreur">

      <h3>Une erreur est survenue</h3>

      {/* Message reçu en props. */}
      <p>{message}</p>

      {/* Afficher le bouton si nécessaire. */}
      {onReessayer && (
        <button
          className="bouton-reessayer"
          onClick={onReessayer}
        >
          Réessayer
        </button>
      )}

    </div>
  );
}

export default MessageErreur;