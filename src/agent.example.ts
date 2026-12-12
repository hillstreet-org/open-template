import { Agent, callable, routeAgentRequest } from "agents";

export type CounterState = {
  count: number;
};

export interface Env {
  CounterAgent: DurableObjectNamespace<CounterAgent>;
  AI: Ai;
}

export class CounterAgent extends Agent<Env, CounterState> {
  initialState: CounterState = { count: 0 };

  @callable()
  increment() {
    this.setState({ count: this.state.count + 1 });
    return this.state.count;
  }

  @callable()
  reset() {
    this.setState({ count: 0 });
    return this.state.count;
  }
}

export default {
  async fetch(request: Request, env: Env) {
    return (
      (await routeAgentRequest(request, env)) ??
      new Response("Not found", { status: 404 })
    );
  },
} satisfies ExportedHandler<Env>;
