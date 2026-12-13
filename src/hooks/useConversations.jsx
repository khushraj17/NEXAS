
import { useEffect, useState } from "react";

const STORAGE_KEY = "nexas_conversations";

function loadStoredState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return {
        conversations: [],
        activeConversationId: null,
      };
    }

    const parsed = JSON.parse(stored);

    if (!Array.isArray(parsed.conversations)) {
      throw new Error("Invalid conversation data");
    }

    const conversations = parsed.conversations.filter(
      (conversation) =>
        conversation &&
        typeof conversation.id === "string" &&
        typeof conversation.title === "string" &&
        Array.isArray(conversation.messages)
    );

    const activeConversationId = conversations.some(
      (conversation) => conversation.id === parsed.activeConversationId
    )
      ? parsed.activeConversationId
      : null;

    return { conversations, activeConversationId };
  } catch (error) {
    console.error("Failed to load conversations:", error);

    return {
      conversations: [],
      activeConversationId: null,
    };
  }
}

function useConversations() {
  const [state, setState] = useState(loadStoredState);


const handleDeleteConversation = (id) => {
  setState((prev) => ({
    conversations: prev.conversations.filter(
      (conversation) => conversation.id !== id
    ),
    activeConversationId:
      prev.activeConversationId === id
        ? null
        : prev.activeConversationId,
  }));
};

const handleRenameConversation = (id, newTitle) => {
  const title = newTitle.trim();

  if (!title) return;

  setState((prev) => ({
    ...prev,
    conversations: prev.conversations.map((conversation) =>
      conversation.id === id
        ? {
            ...conversation,
            title,
            updatedAt: new Date().toISOString(),
          }
        : conversation
    ),
  }));
};

  const { conversations, activeConversationId } = state;

  const activeConversation =
    conversations.find(
      (conversation) => conversation.id === activeConversationId
    ) || null;

  // Persist state whenever conversations or selection changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save conversations:", error);
    }
  }, [state]);

  const handleNewChat = () => {
    setState((prev) => ({
      ...prev,
      activeConversationId: null,
    }));
  };

  const handleSelectConversation = (id) => {
    setState((prev) => ({
      ...prev,
      activeConversationId: id,
    }));
  };

  const handleSendMessage = (text) => {
    const now = new Date().toISOString();

    const newMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      createdAt: now,
    };

    setState((prev) => {
      const activeConversation = prev.conversations.find(
        (conversation) => conversation.id === prev.activeConversationId
      );

      // Create a conversation only after the first message.
      if (!activeConversation) {
        const newConversation = {
          id: crypto.randomUUID(),
          title:
            text.trim().length > 40
              ? `${text.trim().slice(0, 40)}...`
              : text.trim(),
          messages: [newMessage],
          createdAt: now,
          updatedAt: now,
        };

        return {
          conversations: [
            newConversation,
            ...prev.conversations,
          ],
          activeConversationId: newConversation.id,
        };
      }

      return {
        ...prev,
        conversations: prev.conversations.map((conversation) =>
          conversation.id === prev.activeConversationId
            ? {
                ...conversation,
                messages: [...conversation.messages, newMessage],
                updatedAt: now,
              }
            : conversation
        ),
      };
    });
  };

  return {
    conversations,
    activeConversationId,
    activeConversation,
    handleNewChat,
    handleSelectConversation,
    handleSendMessage,
    handleDeleteConversation,
    handleRenameConversation,
  };
}

export default useConversations;
