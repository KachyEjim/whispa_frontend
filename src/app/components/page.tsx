/**
 * Component Showcase Page
 * Demonstrates all UI components with interactive examples
 */

'use client';

import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Input,
  Modal,
  Textarea,
  useToast,
} from '@/components/ui';
import { useState } from 'react';

export default function ComponentsShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [emailValue, setEmailValue] = useState('');
  const [emailError, setEmailError] = useState('');
  const toast = useToast();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmailValue(value);

    // Simple email validation
    if (value && !value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="font-heading text-5xl font-bold text-primary">
            Whispa Design System
          </h1>
          <p className="text-xl text-text-light">
            Interactive component showcase
          </p>
        </div>

        {/* Button Variants */}
        <Card>
          <CardHeader
            title="Button Component"
            subtitle="All variants and sizes"
          />
          <CardBody>
            <div className="space-y-6">
              {/* Variants */}
              <div>
                <h4 className="font-semibold text-text mb-3">Variants</h4>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h4 className="font-semibold text-text mb-3">Sizes</h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              {/* States */}
              <div>
                <h4 className="font-semibold text-text mb-3">States</h4>
                <div className="flex flex-wrap gap-3">
                  <Button isLoading>Loading</Button>
                  <Button disabled>Disabled</Button>
                  <Button fullWidth>Full Width Button</Button>
                </div>
              </div>

              {/* With Icons */}
              <div>
                <h4 className="font-semibold text-text mb-3">With Icons</h4>
                <div className="flex flex-wrap gap-3">
                  <Button
                    leftIcon={
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    }
                  >
                    Add Item
                  </Button>
                  <Button
                    variant="secondary"
                    rightIcon={
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    }
                  >
                    Next Step
                  </Button>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Input Components */}
        <Card>
          <CardHeader
            title="Input Component"
            subtitle="Text inputs with validation"
          />
          <CardBody>
            <div className="space-y-6 max-w-md">
              <Input
                label="Username"
                placeholder="Enter your username"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                hint="This will be your public display name"
              />

              <Input
                type="email"
                label="Email Address"
                placeholder="you@example.com"
                value={emailValue}
                onChange={handleEmailChange}
                error={emailError}
                leftIcon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                    />
                  </svg>
                }
              />

              <Input
                type="password"
                label="Password"
                placeholder="Enter your password"
                rightIcon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                }
              />

              <Input
                label="Disabled Input"
                placeholder="This input is disabled"
                disabled
                value="Cannot edit this"
              />

              <Textarea
                label="Bio"
                placeholder="Tell us about yourself..."
                hint="Maximum 500 characters"
                rows={4}
              />
            </div>
          </CardBody>
        </Card>

        {/* Modal Component */}
        <Card>
          <CardHeader
            title="Modal Component"
            subtitle="Accessible modal dialogs"
          />
          <CardBody>
            <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>

            <Modal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              title="Example Modal"
              description="This is an accessible modal with keyboard support"
              size="md"
              footer={
                <div className="flex justify-end gap-3">
                  <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      toast.success('Action completed successfully!');
                      setIsModalOpen(false);
                    }}
                  >
                    Confirm
                  </Button>
                </div>
              }
            >
              <div className="space-y-4">
                <p className="text-text-light">
                  This modal demonstrates various features:
                </p>
                <ul className="list-disc list-inside space-y-2 text-text-light">
                  <li>Click backdrop to close</li>
                  <li>Press ESC to close</li>
                  <li>Smooth animations with Framer Motion</li>
                  <li>ARIA labels for accessibility</li>
                  <li>Body scroll prevention</li>
                </ul>
              </div>
            </Modal>
          </CardBody>
        </Card>

        {/* Toast Notifications */}
        <Card>
          <CardHeader
            title="Toast Notifications"
            subtitle="Dismissible notifications"
          />
          <CardBody>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="primary"
                onClick={() => toast.success('Successfully saved changes!')}
              >
                Success Toast
              </Button>
              <Button
                variant="danger"
                onClick={() =>
                  toast.error('An error occurred. Please try again.')
                }
              >
                Error Toast
              </Button>
              <Button
                variant="secondary"
                onClick={() => toast.warning('This action cannot be undone!')}
              >
                Warning Toast
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.info('New updates are available.')}
              >
                Info Toast
              </Button>
            </div>
          </CardBody>
        </Card>

        {/* Card Variants */}
        <div className="space-y-4">
          <h2 className="text-2xl font-heading font-semibold text-text">
            Card Variants
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <Card variant="default">
              <CardHeader title="Default Card" />
              <CardBody>Standard card with soft shadow</CardBody>
            </Card>

            <Card variant="elevated">
              <CardHeader title="Elevated Card" />
              <CardBody>Card with stronger shadow</CardBody>
            </Card>

            <Card variant="bordered">
              <CardHeader title="Bordered Card" />
              <CardBody>Card with colored border</CardBody>
            </Card>
          </div>

          <Card variant="elevated" hoverable>
            <CardHeader
              title="Hoverable Card"
              subtitle="Try hovering over me"
              action={
                <Button size="sm" variant="ghost">
                  Action
                </Button>
              }
            />
            <CardBody>
              This card has hover effects and lifts up slightly when you hover
              over it. Great for interactive elements like blog posts or product
              cards.
            </CardBody>
            <CardFooter>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-lighter">
                  Created: Oct 24, 2025
                </span>
                <Button size="sm" variant="outline">
                  Learn More
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>

        {/* Footer */}
        <Card variant="bordered">
          <CardBody>
            <div className="text-center space-y-2">
              <p className="text-text font-semibold">
                ✅ Phase 2: Design System Complete
              </p>
              <p className="text-sm text-text-light">
                All components are responsive, accessible, and ready for use
              </p>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
