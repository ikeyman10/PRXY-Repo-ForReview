#!/usr/bin/env ruby
require 'xcodeproj'

project_path = 'PRXYApp.xcodeproj'
project = Xcodeproj::Project.open(project_path)

# Get the main target
target = project.targets.first

# Get the main group and PRXYApp group
prxy_group = project.main_group.find_subpath('PRXYApp', true)

# Remove existing reference if it exists with wrong path
existing_file = prxy_group.files.find { |file| file.path == 'GoogleService-Info.plist' }
if existing_file
  existing_file.remove_from_project
  puts "🗑️  Removed old GoogleService-Info.plist reference"
end

# Add GoogleService-Info.plist with correct path to the project
file_ref = prxy_group.new_file('PRXYApp/GoogleService-Info.plist')

# Add to build phase (resources)
target.resources_build_phase.add_file_reference(file_ref)

puts "✅ Added GoogleService-Info.plist to Xcode project with correct path"

# Save the project
project.save
puts "✅ Project saved successfully"
