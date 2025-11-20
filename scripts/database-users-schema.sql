-- Ajout du schéma pour la gestion des utilisateurs

-- Table des utilisateurs avec système de rôles
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'gestionnaire_stock', 'livreur', 'responsable_logistique', 'agent_traceabilite')),
    actif BOOLEAN DEFAULT TRUE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    derniere_connexion TIMESTAMP,
    created_by UUID REFERENCES users(id),
    CONSTRAINT check_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Index pour optimiser les recherches
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_actif ON users(actif);

-- Table d'historique des modifications de rôles
CREATE TABLE IF NOT EXISTS user_role_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    ancien_role VARCHAR(50) NOT NULL,
    nouveau_role VARCHAR(50) NOT NULL,
    modifie_par UUID NOT NULL REFERENCES users(id),
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    raison TEXT
);

-- Table des sessions utilisateurs
CREATE TABLE IF NOT EXISTS user_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(500) UNIQUE NOT NULL,
    ip_address INET,
    user_agent TEXT,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_expiration TIMESTAMP NOT NULL,
    actif BOOLEAN DEFAULT TRUE
);

-- Index pour les sessions
CREATE INDEX idx_sessions_token ON user_sessions(token);
CREATE INDEX idx_sessions_user_id ON user_sessions(user_id);

-- Fonction pour mettre à jour automatiquement date_modification
CREATE OR REPLACE FUNCTION update_modified_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.date_modification = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour date_modification
CREATE TRIGGER update_users_timestamp
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_modified_timestamp();

-- Trigger pour enregistrer les changements de rôles
CREATE OR REPLACE FUNCTION log_role_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.role IS DISTINCT FROM NEW.role THEN
        INSERT INTO user_role_history (user_id, ancien_role, nouveau_role, modifie_par)
        VALUES (NEW.id, OLD.role, NEW.role, NEW.id);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER track_role_changes
    AFTER UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION log_role_change();

-- Insertion de l'administrateur par défaut
-- Mot de passe: Admin123! (en production, utilisez bcrypt pour hasher)
INSERT INTO users (id, email, password_hash, nom, prenom, role, actif)
VALUES (
    'admin-001',
    'admin@logisticpro.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5n0r.VqPq3K4C', -- Hash de Admin123!
    'Administrateur',
    'Système',
    'admin',
    true
) ON CONFLICT (email) DO NOTHING;

-- Vue pour les statistiques des utilisateurs par rôle
CREATE OR REPLACE VIEW user_statistics AS
SELECT 
    role,
    COUNT(*) as total_utilisateurs,
    COUNT(CASE WHEN actif = true THEN 1 END) as utilisateurs_actifs,
    COUNT(CASE WHEN actif = false THEN 1 END) as utilisateurs_inactifs,
    MAX(date_creation) as dernier_ajout
FROM users
GROUP BY role;

-- Permissions: Seuls les admins peuvent gérer les utilisateurs
COMMENT ON TABLE users IS 'Table des utilisateurs - Accès restreint aux administrateurs';
COMMENT ON TABLE user_role_history IS 'Historique des modifications de rôles - Audit trail';
