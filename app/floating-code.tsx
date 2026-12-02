export default function FloatingCode() {
  return (
    <div className="floating-code" aria-hidden="true">
      <div className="code-panel code-panel-javascript">
        <span className="code-panel-label">JavaScript</span>
        <pre><code><span className="code-keyword">const</span>{' developer = {\n  name: '}<span className="code-string">&quot;Justin&quot;</span>{',\n  learning: '}<span className="code-keyword">true</span>{'\n};'}</code></pre>
      </div>
      <div className="code-panel code-panel-sql">
        <span className="code-panel-label">SQL</span>
        <pre><code><span className="code-keyword">SELECT</span>{' *\n'}<span className="code-keyword">FROM</span>{' projects;'}</code></pre>
      </div>
      <div className="code-panel code-panel-git">
        <span className="code-panel-label">Git</span>
        <pre><code>{'$ git commit -m '}<span className="code-string">&quot;keep building&quot;</span></code></pre>
      </div>
    </div>
  );
}
