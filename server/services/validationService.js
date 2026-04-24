function validateGraph(nodes, edges) {
  const messages = [];

  const startNodes = nodes.filter((node) => node.type === 'start');
  const endNodes = nodes.filter((node) => node.type === 'end');

  if (startNodes.length === 0) {
    messages.push('Must contain Start Node.');
  }

  if (endNodes.length === 0) {
    messages.push('Must contain End Node.');
  }

  for (const startNode of startNodes) {
    const hasIncomingEdge = edges.some((edge) => edge.target === startNode.id);
    if (hasIncomingEdge) {
      messages.push(`Start node ${startNode.id} should have no incoming edge.`);
    }
  }

  const disconnected = nodes
    .filter((node) => !edges.some((edge) => edge.source === node.id || edge.target === node.id))
    .map((node) => node.id);

  if (disconnected.length > 0) {
    messages.push(`Disconnected nodes: ${disconnected.join(', ')}`);
  }

  const hasCycle = detectCycle(nodes, edges);
  if (hasCycle) {
    messages.push('Cycle detected in workflow graph.');
  }

  return { messages, hasCycle };
}

function detectCycle(nodes, edges) {
  const graph = new Map();
  nodes.forEach((node) => graph.set(node.id, []));
  edges.forEach((edge) => {
    if (graph.has(edge.source)) {
      graph.get(edge.source).push(edge.target);
    }
  });

  const visited = new Set();
  const inStack = new Set();

  const dfs = (nodeId) => {
    if (inStack.has(nodeId)) return true;
    if (visited.has(nodeId)) return false;

    visited.add(nodeId);
    inStack.add(nodeId);

    for (const neighbor of graph.get(nodeId) || []) {
      if (dfs(neighbor)) {
        return true;
      }
    }

    inStack.delete(nodeId);
    return false;
  };

  for (const node of nodes) {
    if (dfs(node.id)) return true;
  }

  return false;
}

module.exports = { validateGraph, detectCycle };
