const PageLoader = () => (
    <div className="page-loader" role="status" aria-live="polite">
        <div className="page-loader-content">
            <div className="page-loader-mark" aria-hidden="true">LJ</div>
            <span className="page-loader-brand">Little Joys</span>
            <div className="page-loader-dots" aria-hidden="true"><i /><i /><i /></div>
            <span className="page-loader-caption">Loading your page...</span>
        </div>
    </div>
)

export default PageLoader
