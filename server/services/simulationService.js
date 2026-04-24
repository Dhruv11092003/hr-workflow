const { validateGraph } = require('./validationService');

function simulate(nodes, edges) {
  const validation = validateGraph(nodes, edges);
  const orderedSteps = topologicalLikeOrder(nodes, edges);

  return {
    orderedSteps,
    validationMessages: validation.messages,
    hasCycle: validation.hasCycle
  };
}

function topologicalLikeOrder(nodes, edges) {
  const inDegree = new Map();
  const adjacency = new Map();

  nodes.forEach((node) => {
    inDegree.set(node.id, 0);
    adjacency.set(node.id, []);
  });

  edges.forEach((edge) => {
    if (adjacency.has(edge.source) && inDegree.has(edge.target)) {
      adjacency.get(edge.source).push(edge.target);
      inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
    }
  });

  const queue = [];
  for (const [nodeId, degree] of inDegree.entries()) {
    if (degree === 0) {
      queue.push(nodeId);
    }
  }

  const ordered = [];
  while (queue.length > 0) {
    const current = queue.shift();
    ordered.push(current);

    for (const neighbor of adjacency.get(current) || []) {
      inDegree.set(neighbor, (inDegree.get(neighbor) || 0) - 1);
      if (inDegree.get(neighbor) === 0) {
        queue.push(neighbor);
      }
    }
  }

  // For cycle cases, include any missing node IDs at end for visibility.
  for (const node of nodes) {
    if (!ordered.includes(node.id)) {
      ordered.push(node.id);
    }
  }

  return ordered;
}

module.exports = { simulate };
