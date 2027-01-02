# Render the same static chart for Jekyll serve and production builds.
require "json"
require "open3"

module Jekyll
  module ResearchTimeline
    def research_timeline(data, language)
      renderer = File.join(__dir__, "sracc", "timeline.js")
      html, error, status = Open3.capture3("node", renderer, language, stdin_data: JSON.generate(data))
      raise Errors::FatalException, "Research timeline: #{error}" unless status.success?

      html
    end
  end
end

Liquid::Template.register_filter(Jekyll::ResearchTimeline)
