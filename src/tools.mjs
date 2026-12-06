export const TOOLS = [
  // openbot.* tools
  {
    name: 'openbot.list_agents',
    description: 'List all OpenBot agents',
    inputSchema: {
      type: 'object',
      properties: {},
      required: []
    }
  },
  {
    name: 'openbot.create_agent',
    description: 'Create a new OpenBot agent',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Agent name' },
        title: { type: 'string', description: 'Short description of agent purpose' },
        description: { type: 'string', description: 'Full agent instructions' }
      },
      required: ['name', 'title', 'description']
    }
  },
  {
    name: 'openbot.read_agent',
    description: 'Get details of a specific agent',
    inputSchema: {
      type: 'object',
      properties: {
        agentId: { type: 'string', description: 'Agent ID' }
      },
      required: ['agentId']
    }
  },
  {
    name: 'openbot.update_agent',
    description: 'Update an existing agent',
    inputSchema: {
      type: 'object',
      properties: {
        agentId: { type: 'string', description: 'Agent ID' },
        name: { type: 'string', description: 'New agent name' },
        title: { type: 'string', description: 'New title' },
        description: { type: 'string', description: 'New description' }
      },
      required: ['agentId']
    }
  },
  {
    name: 'openbot.delete_agent',
    description: 'Delete an agent',
    inputSchema: {
      type: 'object',
      properties: {
        agentId: { type: 'string', description: 'Agent ID to delete' }
      },
      required: ['agentId']
    }
  },
  {
    name: 'openbot.send_message',
    description: 'Send a message to an OpenBot agent',
    inputSchema: {
      type: 'object',
      properties: {
        agentId: { type: 'string', description: 'Target agent ID' },
        message: { type: 'string', description: 'Message content' },
        expectsReply: { type: 'boolean', description: 'Wait for reply', default: true }
      },
      required: ['agentId', 'message']
    }
  },
  {
    name: 'openbot.list_tasks',
    description: 'List agent tasks/conversations',
    inputSchema: {
      type: 'object',
      properties: {
        agentId: { type: 'string', description: 'Filter by agent ID' }
      },
      required: []
    }
  },
  {
    name: 'openbot.read_task',
    description: 'Get task/conversation details',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: { type: 'string', description: 'Task ID' }
      },
      required: ['taskId']
    }
  },
  {
    name: 'openbot.create_image',
    description: 'Generate an image',
    inputSchema: {
      type: 'object',
      properties: {
        prompt: { type: 'string', description: 'Image generation prompt' },
        size: { type: 'string', description: 'Image size', enum: ['256x256', '512x512', '1024x1024'] }
      },
      required: ['prompt']
    }
  },
  {
    name: 'openbot.create_video',
    description: 'Generate a video',
    inputSchema: {
      type: 'object',
      properties: {
        prompt: { type: 'string', description: 'Video generation prompt' }
      },
      required: ['prompt']
    }
  },
  {
    name: 'openbot.search_memories',
    description: 'Search agent memories',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
        agentId: { type: 'string', description: 'Filter by agent ID' }
      },
      required: ['query']
    }
  },
  {
    name: 'openbot.remember',
    description: 'Save a memory',
    inputSchema: {
      type: 'object',
      properties: {
        content: { type: 'string', description: 'Memory content' },
        agentId: { type: 'string', description: 'Agent ID' }
      },
      required: ['content', 'agentId']
    }
  },
  {
    name: 'openbot.update_memory',
    description: 'Update an existing memory',
    inputSchema: {
      type: 'object',
      properties: {
        memoryId: { type: 'string', description: 'Memory ID' },
        content: { type: 'string', description: 'New content' }
      },
      required: ['memoryId', 'content']
    }
  },
  {
    name: 'openbot.forget_memory',
    description: 'Delete a memory',
    inputSchema: {
      type: 'object',
      properties: {
        memoryId: { type: 'string', description: 'Memory ID to delete' }
      },
      required: ['memoryId']
    }
  },
  {
    name: 'openbot.attach_files_to_response',
    description: 'Attach files to agent response',
    inputSchema: {
      type: 'object',
      properties: {
        files: { type: 'array', items: { type: 'string' }, description: 'File paths' }
      },
      required: ['files']
    }
  },
  {
    name: 'openbot.create_routine',
    description: 'Create a scheduled routine',
    inputSchema: {
      type: 'object',
      properties: {
        agentId: { type: 'string', description: 'Agent ID' },
        name: { type: 'string', description: 'Routine name' },
        instruction: { type: 'string', description: 'What the routine does' },
        schedule: { type: 'string', description: 'Cron expression or interval' }
      },
      required: ['agentId', 'name', 'instruction', 'schedule']
    }
  },
  {
    name: 'openbot.list_routines',
    description: 'List agent routines',
    inputSchema: {
      type: 'object',
      properties: {
        agentId: { type: 'string', description: 'Filter by agent ID' }
      },
      required: []
    }
  },
  {
    name: 'openbot.read_routine',
    description: 'Get routine details',
    inputSchema: {
      type: 'object',
      properties: {
        routineId: { type: 'string', description: 'Routine ID' }
      },
      required: ['routineId']
    }
  },
  {
    name: 'openbot.update_routine',
    description: 'Update a routine',
    inputSchema: {
      type: 'object',
      properties: {
        routineId: { type: 'string', description: 'Routine ID' },
        name: { type: 'string', description: 'New name' },
        instruction: { type: 'string', description: 'New instruction' },
        schedule: { type: 'string', description: 'New schedule' },
        active: { type: 'boolean', description: 'Enable/disable' }
      },
      required: ['routineId']
    }
  },
  {
    name: 'openbot.delete_routine',
    description: 'Delete a routine',
    inputSchema: {
      type: 'object',
      properties: {
        routineId: { type: 'string', description: 'Routine ID to delete' }
      },
      required: ['routineId']
    }
  },
  {
    name: 'openbot.run_routine',
    description: 'Manually trigger a routine',
    inputSchema: {
      type: 'object',
      properties: {
        routineId: { type: 'string', description: 'Routine ID' },
        payload: { type: 'string', description: 'Optional payload data' }
      },
      required: ['routineId']
    }
  },
  
  // openbot_browser.* tools
  {
    name: 'openbot_browser.open',
    description: 'Open a URL in browser',
    inputSchema: {
      type: 'object',
      properties: {
        url: { type: 'string', description: 'URL to open' }
      },
      required: ['url']
    }
  },
  {
    name: 'openbot_browser.list_tabs',
    description: 'List open browser tabs',
    inputSchema: {
      type: 'object',
      properties: {},
      required: []
    }
  },
  {
    name: 'openbot_browser.close_tab',
    description: 'Close a browser tab',
    inputSchema: {
      type: 'object',
      properties: {
        tabId: { type: 'string', description: 'Tab ID to close' }
      },
      required: ['tabId']
    }
  },
  {
    name: 'openbot_browser.snapshot',
    description: 'Take a screenshot of current page',
    inputSchema: {
      type: 'object',
      properties: {
        tabId: { type: 'string', description: 'Tab ID' }
      },
      required: ['tabId']
    }
  },
  {
    name: 'openbot_browser.navigate',
    description: 'Navigate to URL in existing tab',
    inputSchema: {
      type: 'object',
      properties: {
        tabId: { type: 'string', description: 'Tab ID' },
        url: { type: 'string', description: 'URL to navigate to' }
      },
      required: ['tabId', 'url']
    }
  },
  {
    name: 'openbot_browser.click',
    description: 'Click an element on page',
    inputSchema: {
      type: 'object',
      properties: {
        tabId: { type: 'string', description: 'Tab ID' },
        selector: { type: 'string', description: 'CSS selector' }
      },
      required: ['tabId', 'selector']
    }
  },
  {
    name: 'openbot_browser.type',
    description: 'Type text into an element',
    inputSchema: {
      type: 'object',
      properties: {
        tabId: { type: 'string', description: 'Tab ID' },
        selector: { type: 'string', description: 'CSS selector' },
        text: { type: 'string', description: 'Text to type' }
      },
      required: ['tabId', 'selector', 'text']
    }
  }
];
