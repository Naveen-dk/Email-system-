-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Threads table (representing a conversation)
CREATE TABLE threads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject VARCHAR(500) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN DEFAULT false,
    is_archived BOOLEAN DEFAULT false,
    is_deleted BOOLEAN DEFAULT false,
    owner_id UUID REFERENCES users(id) ON DELETE CASCADE
);

-- Emails table (messages within a thread)
CREATE TABLE emails (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    thread_id UUID REFERENCES threads(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES users(id),
    sender_email VARCHAR(255) NOT NULL,
    sender_name VARCHAR(255),
    recipient_email VARCHAR(255) NOT NULL,
    cc TEXT[], -- Array of CC emails
    bcc TEXT[], -- Array of BCC emails
    snippet TEXT, -- Short preview of the body
    body_html TEXT NOT NULL,
    body_text TEXT,
    received_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    in_reply_to UUID REFERENCES emails(id) ON DELETE SET NULL, -- References the specific email replied to
    message_id VARCHAR(255) UNIQUE, -- Real SMTP message ID
    references TEXT[] -- Real SMTP references for threading
);

-- Labels table (e.g., Important, Work, Personal)
CREATE TABLE labels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) NOT NULL,
    color VARCHAR(20),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE(name, user_id)
);

-- Thread Labels mapping
CREATE TABLE thread_labels (
    thread_id UUID REFERENCES threads(id) ON DELETE CASCADE,
    label_id UUID REFERENCES labels(id) ON DELETE CASCADE,
    PRIMARY KEY (thread_id, label_id)
);

-- Indexes for high performance
CREATE INDEX idx_emails_thread_id ON emails(thread_id);
CREATE INDEX idx_threads_owner_id_updated_at ON threads(owner_id, updated_at DESC);
CREATE INDEX idx_threads_status ON threads(owner_id, is_archived, is_deleted);
