import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { GraphData, GraphNode, GraphLink, NodeType } from '../types';

interface ForceGraphProps {
  data: GraphData;
  onNodeClick: (node: GraphNode) => void;
}

// Extend d3 types for simulation nodes
// Explicitly adding x, y, fx, fy to ensure TypeScript recognizes them from d3.SimulationNodeDatum
interface SimulationNode extends d3.SimulationNodeDatum, GraphNode {
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
}
interface SimulationLink extends d3.SimulationLinkDatum<SimulationNode>, GraphLink {}

const ForceGraph: React.FC<ForceGraphProps> = ({ data, onNodeClick }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  // Handle resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        });
      }
    };

    window.addEventListener('resize', updateDimensions);
    updateDimensions();
    
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (!svgRef.current || !data) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous render

    const width = dimensions.width;
    const height = dimensions.height;

    // Clone data to avoid mutating props
    const nodes: SimulationNode[] = data.nodes.map(d => ({ ...d }));
    const links: SimulationLink[] = data.links.map(d => ({ ...d }));

    // Color scale based on type
    const colorScale = (type: NodeType) => {
      switch (type) {
        case NodeType.THEME: return '#c39a65'; // Earthy Gold
        case NodeType.CONCEPT: return '#7e583b'; // Dark Earth
        case NodeType.SITE: return '#4b6a58'; // Moss Green (custom, not in tailwind config but matches vibe)
        case NodeType.PERSON: return '#986a43'; // Bronze
        default: return '#999';
      }
    };

    // Simulation setup
    const simulation = d3.forceSimulation<SimulationNode>(nodes)
      .force("link", d3.forceLink<SimulationNode, SimulationLink>(links).id(d => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-400))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius(d => (d as any).val * 2.5).iterations(2));

    // SVG Groups
    const g = svg.append("g");

    // Zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    svg.call(zoom);

    // Draw Links
    const link = g.append("g")
      .attr("stroke", "#e3d0b0")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", 1.5);

    // Draw Nodes
    const node = g.append("g")
      .attr("stroke", "#fff")
      .attr("stroke-width", 1.5)
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("r", d => d.val * 1.2) // Base radius on value
      .attr("fill", d => colorScale(d.type))
      .attr("cursor", "pointer")
      .call(drag(simulation) as any)
      .on("click", (event, d) => {
        event.stopPropagation();
        onNodeClick(d);
      });

    // Labels
    const labels = g.append("g")
      .selectAll("text")
      .data(nodes)
      .join("text")
      .text(d => d.label)
      .attr("font-size", d => Math.max(10, d.val * 0.8))
      .attr("dx", d => d.val + 5)
      .attr("dy", 4)
      .attr("fill", "#333")
      .style("font-family", "Inter, sans-serif")
      .style("pointer-events", "none")
      .style("text-shadow", "1px 1px 2px white");

    // Simulation Tick
    simulation.on("tick", () => {
      link
        .attr("x1", d => (d.source as SimulationNode).x!)
        .attr("y1", d => (d.source as SimulationNode).y!)
        .attr("x2", d => (d.target as SimulationNode).x!)
        .attr("y2", d => (d.target as SimulationNode).y!);

      node
        .attr("cx", d => d.x!)
        .attr("cy", d => d.y!);

      labels
        .attr("x", d => d.x!)
        .attr("y", d => d.y!);
    });

    // Drag helper
    function drag(sim: d3.Simulation<SimulationNode, undefined>) {
      function dragstarted(event: any) {
        if (!event.active) sim.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }

      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }

      function dragended(event: any) {
        if (!event.active) sim.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }

      return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
    }

  }, [data, dimensions, onNodeClick]);

  return (
    <div ref={containerRef} className="w-full h-full bg-earth-50 border border-earth-200 rounded-lg overflow-hidden shadow-inner relative">
      <svg ref={svgRef} width={dimensions.width} height={dimensions.height} className="block" />
      <div className="absolute bottom-4 right-4 bg-white/80 p-2 rounded text-xs text-gray-500 pointer-events-none">
        Scroll to Zoom • Drag to Move
      </div>
    </div>
  );
};

export default ForceGraph;